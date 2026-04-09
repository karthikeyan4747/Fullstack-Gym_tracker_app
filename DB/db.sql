create database gym;

use gym;



create table gym_tracker(
id int primary key auto_increment,
exercise varchar(100) not null,
sets int not null,
reps int not null,
weight int not null,
created_at timestamp default current_timestamp );

select * from gym_tracker;