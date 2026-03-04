const cds = require('@sap/cds');

module.exports = async (srv) => {
    const externalService = await cds.connect.to('myDestination');
    
    srv.on('READ', 'entitySet', async () => {
        const response = await externalService.send({ method: 'GET', path: '/objects', headers: { Accept: 'application/json' } });
        const apiData = Array.isArray(response) ? response : response.data;
        return apiData.map(item => ({
            Name: item.name || '',
            IcaoCode: item.icao || '',
            IataCode: item.iata || ''
        }));
    });

    const externalService2 = await cds.connect.to('myDestinationOdata');
    
    srv.on('READ', 'Persons', async () => {
        const response = await externalService2.send({ method: 'GET', path: '/People', headers: { Accept: 'application/json' } });
        const apiData2 = Array.isArray(response) ? response : response.data;
        return apiData2.map(item => ({
            UserName: item.UserName || '',
            FirstName: item.FirstName || '',
            LastName: item.LastName || '',
            MiddleName: 'This is middle name'
        }));
    });
};