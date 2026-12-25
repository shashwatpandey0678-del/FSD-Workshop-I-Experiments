const express = require('express');
const { buildSchema } = require('graphql');
const { createHandler } = require('graphql-http/lib/use/express');

const app = express();

const schema = buildSchema(`
    type Query {
        hello: String
        student: Student
    }

    type Student {
        name: String
        branch: String
        year: Int
    }
`);

const root = {
    hello: () => 'Welcome to GraphQL API',
    student: () => ({
        name: 'Shashwat',
        branch: 'ECE',
        year: 2
    })
};

app.use('/graphql', createHandler({
    schema: schema,
    rootValue: root
}));

app.listen(4000, () => {
    console.log('GraphQL server running at http://localhost:4000/graphql');
});
