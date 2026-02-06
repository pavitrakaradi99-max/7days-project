import React from 'react'
import './All.css'

const Body = () => {
    
  return (
    <div >
        
      <div className='text-style'  >
       <h1 style={{color:"blue"}}>Wellcome to Cafe World</h1>
         <div> 

     </div>    
 </div>
         <br></br>

        <div>
        <button style={{backgroundColor:"green",padding:"10px 20px,margin:'10px",borderRadius:"10px"}}>Login</button>
         <button style={{backgroundColor:"pink",padding:"10px 20px,margin:'10px",borderRadius:"10px"}}>signin</button>
         </div>
        
         <div>
            <br></br>
            
                <button style={{backgroundColor:"pink",padding:"10px 20px,margin:'10px",borderRadius:"20px"}}><h1>Order your favourite coffe</h1></button>

                </div>
          
            <div className='Main-box'>
                   <div className="box1">
                 <img  className="image"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvpVWd77nfA2j_beCdt5WnlsDYjhQuLVFWmg&s" alt="" />
                 <p1><center>Normal Coffe</center></p1>
                 </div>
                 
                
                  <div className="box1">
                     <img className="image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbvT11aZ-EnHZWW-FRce1PJNb3TGt5-3mF6v9dOeLe7uCGXniKQUMgv4HGwl10PhtMiws&usqp=CAU" alt="" />
                     <div>
                     <p1><center>Brave Coffe</center></p1>
                     </div>
                </div>


                 <div className="box1">
                 <img className="image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpA5S5wE6TYeDVtEFsFp1TPROnOmmYvByLa3jTr6tZGJ82pHuSEHhKpMBWD5WfwA89t0c&usqp=CAU" alt="" />
                <p1><center>Cream Coffe</center></p1>
                 </div>

                 <div className="box1">
                 <img  className="image"src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlalSmOKBZIYqNxSZkx7jB9bbZa3b9xtRFWw&s" alt="" />
                 <p1><center>Ristretto Coffe</center></p1>
                 </div>
                 </div>

           
           <div className='cold'>
                 <div className="box1">
                 <img className="image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJpLh3MzrkF73K3apB0O98LkV6w0BR-2CTiQSyLqOHLzP6yECfCGeZrGZwXabGcgfAZMI&usqp=CAU" alt="" />
                 <p1><center>Macchiato Coffe</center></p1>
                </div>
                

              <div className="box1">
               <img className="image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSpZtblKL1N5aBoSCGG1kPp3utN0b68X4TAOA&s" alt="" />
               <p1><center>Expresso Coffe</center></p1>
                </div>

               <div className="box1">
                    <img className="image" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSD4aeeUpYUyJbuisCV2YIlL4R23oZoI72UAwnfpT7Iwj2LSMYSxZTJt92UyKsBxWDTyAw&usqp=CAU" alt="" />
                    <p1><center> Beans with Coffe</center></p1>
                </div>

                  <div className="box1">
               <img className="image" src="https://www.nestleprofessional.in/sites/default/files/2021-08/Doppio.jpg" alt="" />
               <p1><center>Black Coffe</center></p1>
                </div>
                 </div>


            
         
       

                    
       
       
       
    
        </div>
       
   
  )
}

export default Body