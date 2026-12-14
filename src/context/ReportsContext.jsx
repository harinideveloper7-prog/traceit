import { createContext, useContext, useEffect, useReducer } from 'react';
import { useFetchItems } from '../hooks/useFetchItems';

const ReportsContext = createContext(null);

function reportsReducer(state, action) {
  switch (action.type) {
    case 'INIT_ITEMS': {
      // Keep any user-created items already in state and append API items without duplicates
      const existingIds = new Set(state.map((item) => item.id));
      const newOnes = action.payload.filter((item) => !existingIds.has(item.id));
      return [...state, ...newOnes];
    }

    case 'ADD_REPORT':
      return [action.payload, ...state];

    case 'SUBMIT_CLAIM': {
      const { itemId, claim } = action.payload;
      return state.map((item) =>
        item.id === itemId
          ? { ...item, claims: [claim, ...item.claims] }
          : item
      );
    }

    case 'UPDATE_CLAIM_STATUS': {
      const { itemId, claimId, decision } = action.payload;
      return state.map((item) => {
        if (item.id !== itemId) return item;

        const updatedClaims = item.claims.map((claim) => {
          if (claim.id === claimId) return { ...claim, status: decision };
          // If one claim is accepted, auto-reject other pending claims on the same item
          if (decision === 'accepted' && claim.status === 'pending') {
            return { ...claim, status: 'rejected' };
          }
          return claim;
        });

        return {
          ...item,
          status: decision === 'accepted' ? 'claimed' : item.status,
          claims: updatedClaims,
        };
      });
    }

    default:
      return state;
  }
}

export function ReportsProvider({ children }) {
  const { fetchedItems, loading, error } = useFetchItems();
  const [items, dispatch] = useReducer(reportsReducer, []);

  useEffect(() => {
    if (fetchedItems.length > 0) {
      dispatch({ type: 'INIT_ITEMS', payload: fetchedItems });
    }
  }, [fetchedItems]);

  function addReport(reportData, user) {
    const newReport = {
      id: `report-${crypto.randomUUID()}`,
      ...reportData,
      image:
        reportData.image?.trim() ||
        'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?w=600&auto=format&fit=crop',
      status: 'open',
      ownerId: user.id,
      ownerName: user.name,
      claims: [],
    };
    dispatch({ type: 'ADD_REPORT', payload: newReport });
    return newReport;
  }

  function submitClaim(itemId, message, user) {
    const claim = {
      id: `claim-${crypto.randomUUID()}`,
      claimantId: user.id,
      claimantName: user.name,
      claimantEmail: user.email,
      message,
      status: 'pending',
      createdAt: new Date().toISOString().split('T')[0],
    };
    dispatch({ type: 'SUBMIT_CLAIM', payload: { itemId, claim } });
  }

  function updateClaimStatus(itemId, claimId, decision) {
    dispatch({ type: 'UPDATE_CLAIM_STATUS', payload: { itemId, claimId, decision } });
  }

  return (
    <ReportsContext.Provider
      value={{ items, loading, error, addReport, submitClaim, updateClaimStatus }}
    >
      {children}
    </ReportsContext.Provider>
  );
}

export function useReports() {
  return useContext(ReportsContext);
}