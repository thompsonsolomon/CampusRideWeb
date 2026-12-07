import Top from '../components/Screens/Home/Top'
import HomeSearch from '../components/Screens/Home/HomeSearch'
import ResponsiveHeader from '../components/common/ResponsiveHeader'
import RecentRide from '../components/Screens/Home/RecentRide'
import QuickActions from '../components/Screens/Home/QuickActions'
import PromoBanner from '../components/Screens/Home/PromoBanner'
import UpcomingRide from '../components/Screens/Home/UpcomingRide'
import NearbyDrivers from '../components/Screens/Home/NearbyDrivers'

// function Home() {
//   return (
//     <div className='bg-white w-full'>
//       <Top />
//       <HomeSearch />
//       <QuickActions />
//       <PromoBanner />
//       <UpcomingRide />
//       <NearbyDrivers />
//       <RecentRide />
//       <ResponsiveHeader />
//     </div>
//   )
// }

// export default Home


function Home() {
  return (
    <div className="bg-white w-full min-h-[100dvh]">
      <main className="w-full pb-[100px]">
        <Top />
        <HomeSearch />
        <QuickActions />
        <PromoBanner />
        <UpcomingRide />
        <NearbyDrivers />
        <RecentRide />
      </main>

      <ResponsiveHeader />
    </div>
  );
}

export default Home;
