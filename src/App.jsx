import { ZegoSuperBoardManager } from 'zego-superboard-web';
import {ZegoExpressEngine} from 'zego-express-engine-webrtc'
import { useEffect } from 'react';
import Tools from './Tools';

const App = () => {

  const userID = 'raheem7348';
  const token = "04AAAAAGiOGtQADDJS2LMCCuRtEjaPkQC0XPIqqTwKhgEHXXs5V4AdoRcBikp60ELnMLwPZhPRjPA2OdSD+vwlWA857V9UbJ/7o+0JzQZFAgzdwHLNyciTDqg2z4wErXXK8NTROwPDj6U+pyPBw3OJ8HQdUYRO92oOumEk+6b9KucTibPgV21RZ+Hj9cZQS7BUBKxftozINcd8B+9thRVi5sD3wxBxLbbk+Eo+7VTyuA8xkCns0HUjQIN6A3DucVC9Xj4PG8riPjJ7ctQeAQ==";

  const roomID = '7348';
  const userName = "raheem_7348"
   
  const zg = new ZegoExpressEngine(appID, server);

  const zegoSuperBoard = ZegoSuperBoardManager.getInstance();

  const initBoard = async ()=>{
    await zegoSuperBoard.init(zg, {
    parentDomID: 'parentDomID', // D of the parent container to be mounted to.
    appID,                 // The AppID you get.
    userID,              //  User-defined ID
    token               // The Token you get that used for validating the user identity.
});

await zg.loginRoom(roomID, token, {userID, userName}, {userUpdate: true});

   await zegoSuperBoard.createWhiteboardView({
    name: 'Virtual-Board', // Whiteboard name
    perPageWidth: 1600, // Width of each whiteboard page
    perPageHeight: 900, // Height of each whiteboard page
    pageCount:1 // Page count of a whiteboard
    });

  }


  useEffect(()=>{
    if(zegoSuperBoard){
      initBoard();
    }
  },[zegoSuperBoard])


  return (
    <div className='h-[100vh] bg-black w-full'>
      
      <div id="parentDomID" className='h-full w-full'></div>
      <Tools/>
    </div>
  )
}

export default App
