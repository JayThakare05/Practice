import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import CardActionArea from '@mui/material/CardActionArea';
export default function InfoBox({info}){
    let hotUrl='https://thumbs.dreamstime.com/b/heat-wave-extreme-sun-sky-background-hot-weather-global-warming-concept-temperature-summer-season-148330905.jpg';
    let coldUrl='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbolKAxRPEUv9gcJzyN96IqG7Pr6rGfYdeIlD8FVJsRcrUoY5O1GyhPnU&s'
    let rainUrl='https://images.unsplash.com/photo-1498847559558-1e4b1a7f7a2f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHJhaW58ZW58MHx8MHx8fDA%3D'
    return(
        <>
        <br /><br />
        <div className="card" style={{textAlign:'center',display:'flex',justifyContent:'center'}}>
        {info &&
            <Card sx={{ minWidth: 345 }} >
            <CardActionArea >
                <CardMedia
                component="img"
                height="140"
                image={
                    info.humidity > 80
                        ? rainUrl
                        : info.temp > 15
                        ? hotUrl
                        : coldUrl
        }
                alt="green iguana"
                />
                <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                    {info.city}
                </Typography>
                <p>Temperature:{info.temp}C</p>
                <p>Humidity:{info.humidity}</p>
                <p>TempMax:{info.tempMax}</p>
                <p>TempMin:{info.tempMin}</p>
                <p>Feels Like:{info.feelsLike}</p>
                <p>Weather:{info.weather}</p>
            
                </CardContent>
            </CardActionArea>
            </Card>
}</div>
        </>
    )
}