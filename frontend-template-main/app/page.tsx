

import Header from "./_components/header"
import Conditions from "./_components/conditions"

import Working from "./_components/working"
import Review from   "./_components/reviews"
import Consult from "./_components/consultation"
import Seenin from "./_components/seenin"
import Ques from "./_components/questions"
import Footer from "./_components/footer"
export default function Homepage(){
    return(
       <div className="overflow-x-hidden overflow-y-hidden">
         <Header />
         <Conditions/>
         <Working/>
         <Review/>
         <Consult/>
        <Seenin/>
        <Ques/>
         <Footer/>
      </div>
  
    
     
       
     
    )

}