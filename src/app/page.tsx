import { Metadata } from 'next';
import { api } from '#pods/house-list';
import { mapHouseListFromApiToVm } from '#pods/house-list';
import { HouseList } from '#pods/house-list/house-list.component';

export const metadata: Metadata = {
  title: 'Casas Rurales',
};

const RootPage = async () => {
  // cache: 'force-cache' is the default value
  const houseList = await api.getHouseList({ cache: 'no-store' });
  console.log('House list at build time:', { houseList });

  return <HouseList houseList={mapHouseListFromApiToVm(houseList)} />;
};

export default RootPage;
