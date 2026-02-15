interface News {
    title: string;
    time: string;
    readers: string;
}

interface INews {
    news: News[];
}


function News({news}: INews){
    return (
        <div>
            <div>
                <h2>LinkedIn News</h2>
                <h3>Top stories</h3>
            </div>
            {news.map((data) => {
                return (
                  <div style={{marginBottom: 10}}>
                    <div>{data.title}</div>
                    <div style={{ display: "flex", color: 'gray'}}>
                      <span style={{paddingRight: '10px'}}>{data.time}</span>
                      <span>{data.readers}</span>
                    </div>
                  </div>
                );
            })}
        </div>
    )
}

export default News;