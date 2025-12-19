const MainComponent=(Hello)=>
{
    return function EnhancedComponent(props)
    {
        return <div style={{
            border:"1px solid #000",
            padding:"20px",
            borderRadius:"6px",
            margin:"30px"
        }}>
            <Hello {...props}/>
        </div>
    }
}

const Hello=()=>{
    return <h1>This is hello word</h1>
}
const HOCComp = () => {
  const BorderComponent=MainComponent(Hello);
  return <BorderComponent/>
}

export default HOCComp
