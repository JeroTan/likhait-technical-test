# Database env
In order to run or migrate database please use the following

```bash
.\env-runner.bat bundle exec rails db:create db:migrate db:seed
```

For local installation without docker, especially in windows, please follow this step.
Get it from here: https://dev.mysql.com/downloads/installer/
Then just hit "next" until you are in the part where it says password. REMEMBER IT!
Then type in the .env.
Usually the username is root and host is localhost for local development.

# Running the Ruby Server
Just like from last time, you need to run also the env-runner so that you can get the env. 
> "Developer's Note" Actually coming from only Node.JS and Composer I'm not really sure where to create similar custom commands just like in package.json.
```bash
.\env-runner.bat bundle exec rails server
```