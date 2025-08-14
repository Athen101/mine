import React from "react";
class Restaurant extends React.Component{
    constructor(){
        super();
        this.state={
            restaurants:[
                {
                    id:"res1",
                    name:"omuni",
                    menu:[{id:"m1",text:"appam"},
                        {id:"m2",text:"payasam"},
                        {id:"m3",text:"chutney"}
                    ]
                },
                {
                    id:"res2",
                    name:"omus",
                    menu:[{id:"m1",text:"idli"},
                        {id:"m2",text:"vada"},
                        {id:"m3",text:"dosa"}
                    ]
                }
            ]
        }
    };
    render()
    {
        return(
            <div>
                <h2>list of restaurants with menu</h2>
                    <ul>
                        {this.state.restaurants.map((rest)=>(<li key={rest.id}><h4>{rest.name}</h4>
                        <ul>
                            {rest.menu.map((item)=>(<li key={item.id}>{item.text}</li>))}
                        </ul>
                        </li>))};
                    </ul>
            </div>
        )
    }
}
export default Restaurant;