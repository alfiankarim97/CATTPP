import { TryoutPackage } from '../../types/cat';
import { PAKET_1 } from './paket1';
import { PAKET_2 } from './paket2';
import { PAKET_3 } from './paket3';
import { PAKET_4 } from './paket4';
import { PAKET_5 } from './paket5';

export const TRYOUT_PACKAGES: TryoutPackage[] = [
  PAKET_1,
  PAKET_2,
  PAKET_3,
  PAKET_4,
  PAKET_5,
];

export function getPackageById(id: string): TryoutPackage | undefined {
  return TRYOUT_PACKAGES.find((p) => p.id === id);
}
