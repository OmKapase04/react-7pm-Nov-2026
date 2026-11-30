import { useState } from "react";


export function ChildComponent({onChildClick}){

    function SendClick(){
        onChildClick({title:'Hello from Child', list:['A', 'B']});
    }

    return(
        <div className="border border-2 p-4 bg-dark text-white">
            <h4>Child</h4>
            <button onClick={SendClick} className="btn btn-light">Send</button>
        </div>
    )
}


export function DataTransportDemo(){

    const [msg, setMsg] = useState('wating for data from child');

    function ParentSubscriber(e){
        setMsg(e.title);
        console.log(e.list);
    }

    return(
        <div className="container-fluid border border-3 p-4 m-3">
            <h2>Parent</h2>
            <p>{msg}</p>
            <ChildComponent onChildClick={ParentSubscriber} />
        </div>
    )
}