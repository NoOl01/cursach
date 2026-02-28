import {useSearchParams} from "react-router-dom";
import {useEffect, useState} from "react";

export default function CategoryPage() {
    const [searchParams] = useSearchParams();
    const [products, setProducts] = useState([]);

    useEffect(() => {
        const params = Object.fromEntries([...searchParams]);
        fetch(`/api/products?${new URLSearchParams(params)}`)
            .then(res => res.json())
            .then(setProducts)
            .catch(console.error);
    }, [searchParams]);

    return (
        <>
            <div>

            </div>
            <div>

            </div>
        </>
    )
}