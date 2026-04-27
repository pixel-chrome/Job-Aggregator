import Header from '../components/header'
import Search from '../components/search'
import Offers from '../components/offers'
import Detail from '../components/detail'



function PagePrincipale() {
  return (
    <div >
        <div className="w-full fixed top-0 left-0 z-10">
            <Header />
        </div>
      

      <main className="pt-32">
        <div className="flex flex-col h-screen ">
            <div className="flex justify-center items-center h-32">
                <Search />
            </div>
            <div className="flex flex-1">
                <div className="flex justify-center w-2/5">
                    <Offers />
                </div>
                <div className="flex justify-center w-3/5">
                    <Detail />
                </div>
            </div>
        </div>
        
      </main>
    </div>
  )
}

export default PagePrincipale