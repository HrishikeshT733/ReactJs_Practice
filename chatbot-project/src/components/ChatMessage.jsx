import './ChatMessage.css';
export function ChatMessage({message,sender }){
 // const {message,sender }=props;
  //   if(sender==="robot"){
  //   return(
  //     <div>
  //       <img src="images/robot.png" width="50"/>
  //          {message}
           
  //     </div>
  //   );
  // }

  return(
<div className={
  sender==="user"
    ? 'chat-message-user'
    :'chat-message-robot'
  }> 
  { sender==="robot" && (                  // this && is used for if else condition
    <img src="images/robot.png" className="chat-message-profile"/>

  )}
  <div className="chat-message-text">
     {message}
   </div>
   { sender==="user" &&  (
    <img src="images/user.png"className="chat-message-profile"/>

  )}
</div>


  );


}