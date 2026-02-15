interface ISearchBox {
    placeholder: string;
}

function SearchBox({placeholder}: ISearchBox){
    return (    
        <div style={{paddingLeft: '5px', paddingTop: '5px'}}>
            <input style={{width: 200, padding:'2px', borderRadius: '20px', paddingLeft: '10px'}} type="text" placeholder={placeholder}/>
        </div>
    )
}


export default SearchBox;