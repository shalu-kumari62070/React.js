import React from "react";

function Card({username, somearr, myobjs}) {
    console.log(username);
    const {username: objUsername, age} = myobjs;
    // myobjs se username aur age nikaal rahe hain,
    // aur username ko objUsername naam diya(rename kiya hai) taki props wale username se     conflict na ho

    return (
        <div className="flex flex-col rounded-xl  p-4"
        style={{
          border: '0.88px solid',
          backdropFilter: 'saturate(180%) blur(14px)',
          background: ' #ffffff0d',
        }}
      >
        {/* now we print array with the help of props */}
        <h1>Array values:</h1>
        {
          somearr.map((element, index)=>{
            return <p key={index}>[ {element} ]</p>
          })
        }
        <h1>Object value : -</h1>
        <p>username={objUsername} and age = {age}</p>
        <div>
          <img
            src="https://res.cloudinary.com/ddcg0rzlo/image/upload/v1652470298/9StaF0UBJfih_df0248.gif"
            alt="nft-gif"
            width="400"
            height="400"
            className="rounded-xl"
          />
        </div>
        <div className="flex flex-col  rounded-b-xl py-4 ">
          <div className="flex justify-between">
            <h1 className="font-RubikBold ">{username}</h1>
            <h1 className="font-bold font-RubikBold">Price</h1>
          </div>
          <div className="flex  justify-between font-mono">
            <p>#345</p>
            <p>0.01</p>
          </div>
        </div>
      </div>
    )
}

export default Card