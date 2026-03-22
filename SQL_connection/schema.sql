create table user(
    id varchar(50) primary key,
    username varchar(100) unique,
    email varchar(100) unique not null,
    password varchar(50) not null
);  