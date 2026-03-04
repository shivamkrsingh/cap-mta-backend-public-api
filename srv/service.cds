using { schemaTarget as schema } from '../db/schema';
using { schemaTargetcustomer as schemaTargetcustomer } from '../db/test';
using { schemaTargetcustomers as schemaTargetcustomers } from '../db/folder/test';


service RealTimeService {

    // Expose the People entity from the database
    entity entitySet as projection on schema.AirportTemp;
    entity Persons as projection on schema.Person;
    entity customers as projection on schemaTargetcustomer.customer;
    entity customerss as projection on schemaTargetcustomers.customers;
    
}
