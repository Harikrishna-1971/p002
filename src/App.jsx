import React, { Component } from 'react';
import './App.css';
class App extends Component {
    constructor() {
        super();
        this.state = { data: {
            name:"Hari",
            role:"student",
            bio:"Loves to learn new technologies.",
            status:[{lable:"posts",value:"82"},
                {lable:"followers",value:"2.5K"},
                {lable:"following",value:"190"},]
        } };
    }
    render() {
        const {data} = this.state;
        const BASEURL = import.meta.env.BASE_URL;
        return (
            <div className='app'>
                <div className='profile'>
                <img src={BASEURL+"profile.png"} alt=''/>
                <div className='info'>
                <legend className='name'>{data.name}</legend>
                <legend className='role'>{data.role}</legend>
                <legend className='bio'>{data.bio}</legend>
                <button className='follow'>FOLLOW</button>
                <button className='message'>MESSAGE</button>
                </div>
             </div>
             <div className='status'>
                {data.status.map((d)=>(
                    <div className='info'>
                        <legend className='value'>{d.value}</legend>
                        <legend className='label'>{d.lable.toUpperCase()}</legend>
                    </div>
                ))}
             </div>
            </div>
        );
    }
}

export default App;
