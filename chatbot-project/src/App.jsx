import { useState,useEffect,useRef } from 'react'
import ChatInput from './components/ChatInput';
import { ChatMessages } from './components/ChatMessages';
import './App.css'

   

function App(){
    
 const [chatMessages, setChatMessages]= useState([{
            message:'hello ChatBot',
            sender:'user',
            id:'id1'
          },
          {
            message:'Hello ! How Can I Help you ?',
            sender:'robot',
            id:'id2'
          },
          {
            message:`Can you get me today's  date`,
            sender:'user',
            id:'id3'
          },
          {
            message:`Today's  date is 21/11/2025`,
            sender:'robot',
            id:'id4'
          },
        
        
        ]);
      //  const[chatMessages, setChatMessages]=array; //Array Destructuring
        // const chatMessages= array[0];
        // const setChatMessages=array[1];
      

          return(
            <div className="app-container">
              
                <ChatMessages
                  chatMessages={chatMessages}
                />
               <ChatInput 
                  chatMessages={chatMessages}     setChatMessages={setChatMessages}
                />
          </div>
          );
       }

export default App
