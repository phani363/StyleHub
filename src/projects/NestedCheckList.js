import logo from './logo.svg';
import './App.css';
import React, {useState} from "react";

const checkList = [
  {
    id:1,
    title: "one"
  },
  {
    id:2,
    title:"two",
    child: [
      {
        id: 2.1,
        title: "two one",
        child:[{
          id: 211,
          title:"two one one"
        }]
      }
    ]
  },
  {
    id:3,
    title:"three"
  }
];


function App() {

  const [checked, setChecked] = useState({1: true})
  
    const RenderChild = ({child}) => {

      const handleChange = (isChecked, node)=> {
        setChecked((prev)=>{
          const newChecked = {...prev, [node.id]: isChecked};
          const nestedCheck=(node)=>{
          node.child?.forEach((check)=> {
            newChecked[check.id]=isChecked
            check.child && nestedCheck(check);
          })
          }
          nestedCheck(node);
          return newChecked;
        })
      }
    return(
      <div>
        {child?.map((check)=>(
          <div className="parent" key={check.id} style={{paddingLeft:"10px"}}>
            <input type="checkbox" value={check.title} checked={checked[check.id] || false} onChange={(e)=> handleChange(e.target.checked, check)}/>
            <span>{check.title}</span>
            {check.child && <RenderChild child={check.child}/> }
          </div>
        ))}
      </div>
    );
  };


  return (
    <div className="App" css>
       <RenderChild child={checkList}/>
      
    </div>
  );
}

export default App;
