import { Component } from "react";
import Child from "./Child";
import Cards from "./Cards";
import {CardDetails,hotelCards} from "./Data";
import DefaultProps from "./DefaultProps";

export default class App extends  Component{
  render(){
    return <>
         {/* using array index values
         <Cards imgSrc={CardDetails[0].imgSrc} title={CardDetails[0].title} imgAlt={CardDetails[0].imgAlt} description={CardDetails[0].description} />

         {/* using map function */}
         {/* {CardDetails.map(res=>(
          <Cards imgSrc={res.imgSrc} imgAlt={res.imgAlt} description={res.description} title={res.title} />
         ))}  */}

         <Cards/>

         <DefaultProps mobileNo={990865432} userName="Reena"/>

         {/* <Child ename="Reena" age={24} isPassed= {true}  subject={undefined} skills={["java","python"]} data={function (){ console.log("hi")}} address={{street:"phase 8",area:"Kphb colony"}}/>
         <Child ename="Radhi" age={34} isPassed={false} subject={null} skills={["java","python","webdevelopment"]} data={function (){ console.log("hello")}} address={{street:"phase 8",area:"Kukatpally"}}/>
         <Child ename="Teju" age={24} isPassed={false} subject={null} skills={["React","html","css"]} data={function (){ console.log("hey")}} address={{street:"phase 8",area:"Kakinada"}}/> */}
    </>
  }
}