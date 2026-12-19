import { Navigate, useLocation } from 'react-router-dom';

/** Legacy `/cars` browse URL → unified buy experience (GadiDikhao-style). */
export function BrowsePage() {
  const { search } = useLocation();
  return <Navigate to={`/buy${search}#available-cars`} replace />;
}