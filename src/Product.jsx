function product() {
    const product = {
        name:"Boat Airpods",
        description:"Boat Airpods 300TWS",
        price:999,
        imageurl:"https://www.googleadservices.com/pagead/aclk?sa=L&ai=DChsSEwjXlM3lnfiNAxV1pWYCHYC2JM8YACICCAEQIxoCc20&co=1&gclid=CjwKCAjwpMTCBhA-EiwA_-MsmayFTrTA8HJo8rLkxIv7U0yRfFcJnXfuewjr3Q7AdFPjl6yU8MX8URoCq4oQAvD_BwE&ei=b0FRaJjmCNOd4-EPpK3_wAM&ohost=www.google.com&cid=CAESeOD2sEIIOICp1A6pJYBtDkGH0LSV2IDTqLwrE7Kn4lIhzS5U-UY_LoAAiHOPNQouHBF-z1ArNqhRB1I70inUAeJ0WvYlg6Way9LWNfOYOS36gJD538Kbxq8tDmbghxE_9MJ5KYgrcwb6H-COIooFh5-uPln_-fbqog&category=acrcp_v1_40&sig=AOD64_3djK2sZFgb9K8Z77tF53lNYSNDbA&ctype=5&q=&sqi=2&ved=2ahUKEwjY2cjlnfiNAxXTzjgGHaTWHzgQ9aACKAB6BAgJEBM&adurl="
    }
    return(
        <div>
            <div>
                <img src={product.imageUrl} alt={product.name} />
                <h3></h3>
            </div>
        </div>
    )
}

export default product;