export default function LandingPage(){
    return (
        <div>
            <div className="flex flex-row justify-between">
                <div>
                <h1>Buy</h1>
                <h1>Sell</h1>
                <h1>Explore</h1>
                </div>
                <div className="flex flex-col">
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">Log in</button>
                    <button className="bg-blue-500 text-white px-4 py-2 rounded">Log in</button>
                    <button>Register</button>
                </div>
            </div>
            <div>
                TODO:Cards
            </div>
        </div>
    );
}