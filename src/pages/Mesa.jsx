import { Navigate, useSearchParams } from 'react-router-dom';

// A mesa em si é desenhada em Layout, atrás de todas as fichas.
export default function Mesa() {
    const [params] = useSearchParams();
    // link antigo do currículo
    if (params.has('cv')) return <Navigate to="/sobre?cv" replace />;
    return (
        <>
            <title>Iriedson Vilar</title>
            <h1 className="visually-hidden">Iriedson Vilar</h1>
        </>
    );
}
