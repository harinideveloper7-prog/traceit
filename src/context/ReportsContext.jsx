import { createContext, useContext, useEffect, useReducer } from 'react';
import { useFetchItems } from '../hooks/useFetchItems';

const ReportsContext = createContext(null);

const DEFAULT_IMAGE =
  'https://images.unsplash.com/photo-1586769852044-692d6e3703f0?w=600&auto=format&fit=crop';

function reportsReducer(state, action) {
  if (action.type === 'SET_ITEMS') {
    const newItems = action.payload.filter((newItem) => {
      const alreadyExists = state.some((oldItem) => oldItem.id === newItem.id);
      return !alreadyExists;
    });
    return [...state, ...newItems];
  }

  if (action.type === 'ADD_REPORT') {
    return [action.payload, ...state];
  }

  if (action.type === 'SUBMIT_CLAIM') {
    const itemId = action.payload.itemId;
    const newClaim = action.payload.claim;

    return state.map((item) => {
      if (item.id === itemId) {
        return {
          ...item,
          claims: [newClaim, ...item.claims],
        };
      }
      return item;
    });
  }

  if (action.type === 'UPDATE_CLAIM_STATUS') {
    const itemId = action.payload.itemId;
    const claimId = action.payload.claimId;
    const decision = action.payload.decision;

    return state.map((item) => {
      if (item.id !== itemId) {
        return item;
      }

      const updatedClaims = item.claims.map((claim) => {
        if (claim.id === claimId) {
          return { ...claim, status: decision };
        }
        if (decision === 'accepted' && claim.status === 'pending') {
          return { ...claim, status: 'rejected' };
        }
        return claim;
      });

      const updatedStatus = decision === 'accepted' ? 'claimed' : item.status;

      return {
        ...item,
        status: updatedStatus,
        claims: updatedClaims,
      };
    });
  }

  return state;
}

export function ReportsProvider({ children }) {
  const { fetchedItems, loading, error } = useFetchItems();
  const [items, dispatch] = useReducer(reportsReducer, []);

  useEffect(() => {
    if (fetchedItems.length > 0) {
      dispatch({ type: 'SET_ITEMS', payload: fetchedItems });
    }
  }, [fetchedItems]);

  function addReport(reportData, user) {
    let imageUrl = DEFAULT_IMAGE;
    if (reportData.image && reportData.image.trim() !== '') {
      imageUrl = reportData.image.trim();
    }

    const newReport = {
      id: 'report-' + Date.now(),
      title: reportData.title,
      type: reportData.type,
      category: reportData.category,
      location: reportData.location,
      date: reportData.date,
      description: reportData.description,
      image: imageUrl,
      status: 'open',
      ownerId: user.id,
      ownerName: user.name,
      claims: [],
    };

    dispatch({ type: 'ADD_REPORT', payload: newReport });
    return newReport;
  }

  function submitClaim(itemId, message, user) {
    const newClaim = {
      id: 'claim-' + Date.now(),
      claimantId: user.id,
      claimantName: user.name,
      claimantEmail: user.email,
      message: message,
      status: 'pending',
      createdAt: new Date().toLocaleDateString(),
    };

    dispatch({
      type: 'SUBMIT_CLAIM',
      payload: { itemId: itemId, claim: newClaim },
    });
  }

  function updateClaimStatus(itemId, claimId, decision) {
    dispatch({
      type: 'UPDATE_CLAIM_STATUS',
      payload: { itemId: itemId, claimId: claimId, decision: decision },
    });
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
