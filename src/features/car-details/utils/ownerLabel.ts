export function ownerLabel(owners: number): string {
  return owners === 1 ? '1st owner' : `${owners} owners`;
}