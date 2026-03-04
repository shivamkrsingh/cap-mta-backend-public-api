namespace schemaTarget;

entity AirportTemp {
   
    key Name     : String;     // Optional
        IcaoCode : String;     // Optional
        IataCode : String;     // Optional

}

entity Person {
    key UserName   : String;
        FirstName  : String;
        LastName   : String(26);
        MiddleName : String;
}

entity customer {
    key Name : String
}