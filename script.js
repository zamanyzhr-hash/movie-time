function filterMovies(category){

    var movies = document.getElementsByClassName("movie");

    for(var i = 0; i < movies.length; i++){

        if(category === "all"){
            movies[i].style.display = "block";
        }
        else{
            if(movies[i].classList.contains(category)){
                movies[i].style.display = "block";
            }else{
                movies[i].style.display = "none";
            }
        }
    }
}

window.onload = function(){
    var movies = document.getElementsByClassName("movie");

    for(var i = 0; i < movies.length; i++){
        movies[i].classList.add("show");
    }
}

var movieData = {

    "Inception":{
        image:"images/inception.jpg",
        genre:"علمی تخیلی",
        country:"آمریکا",
        rate:"8.8",
        actors:"Leonardo DiCaprio",
        story:"داستان مردی به نام دام کاب را روایت میکند که از توانایی های خاص برخوردار ست.او یک سارق ماهر اطلاعات سری سازمان های جاسوسی و نظامی است به طوری که میتواند ذهن و فکر افراد را هنگامی که خواب هستند از انها برباید و همه چیز را در رابطه با کاری که قرار است انجام بدهند بداند"
    },

    "Joker":{
        image:"images/joker.jpg",
        genre:"درام ، جنایی ، هیجان انگیز",
        country:"آمریکاو کانادا",
		year:"2019",
        rate:"8.4",
        actors:"Joaquin Phoenix",
        story:"این فیلم داستان آرتور فلک را روایت میکند که دلقک یک سیرک و یک کمدین شکست خورده استو اتفاقاتی باعث میشود که او تبدیل به ادمی بیرحم و ترسناک شود"
    },

    "Breaking Bad":{
        image:"images/breaking.jpg",
        genre:"درام",
        country:"آمریکا",
        rate:"9.5",
        actors:"Bryan Cranston",
        story:"این سریال داستان والتر وایت دانشمند شیمی زحمتکشی که معلم یک دبیرستان است را ب تصویر میکشد که بعد از اینکه متوجه میشود مبتلا به سرطان ریه است پیش از فرا رسیدن مرگش برای تامین مالی خانواده اش شروع به تولید مواد مخدر میکند"
    },
	
	"Vampire Diaries":{
		image:"images/vampire.jpg",
		 genre:"درام ،فانتزی ، ترسناک",
        country:"آمریکا",
		year:"2009",
        rate:"7.8",
        actors:"Nina Dobrev , Paul Wesley and Ian Somerhalder",
        story:"داستان دو برادر خون‌آشام به نام‌های استفن و دیمن که دارای زندگی جاودانه هستند، قرن‌هاست میلشان برای نوشیدن خون انسان را مخفی کرده و میان مردم زندگی می‌کنند. آن‌ها قبل از اینکه اطرافیان متوجه عدم تغییر سن آن‌ها شوند، از شهری به شهر دیگر نقل مکان می‌کنند. اکنون آن دو به شهر ویرجینیا بازگشته‌اند، همان جایی که به خون‌آشام تبدیل شدند. استفن پسر شریفی است که خوردن خون انسان را برای خود ممنوع کرده است تا مجبور نباشد کسی را بکشد، اما همواره سعی می‌کند مراقب اعمال برادر شرورش، دیمن باشد."
	},

    "Money Heist":{
		image:"images/money.jpg",
		 genre:"اکشن، جنایی، ماجرا جویی",
        country:"اسپانیا",
		year:"2017",
        rate:"8.2",
        actors:"Ursula Corbero, Itziar Ituno, Alvaro Morte, Pedro Alonso",
        story:" داستان گروهی از سارقان حرفه‌ای به رهبری شخصی با نام مستعار “پروفسور” را روایت می‌کند که قصد دارند بزرگ‌ترین سرقت تاریخ را انجام دهند."
	},

     "the walking dead":{
		image:"images/walking1.jpg",
		 genre:"ترسناک، هیجانی",
        country:"آمریکا",
		year:"2010",
        rate:"8.1",
        actors:"Andrew Lincoln,Norman Reedus,Laurie Holden",
        story:" داستان آن با بیدار شدن ریک گرایمز، معاون کلانتر، از کما آغاز می‌شود. وقتی او به هوش می‌آید، متوجه می‌شود که جهان توسط یک ویروس زامبی به آخرین نقطه‌ی فروپاشی رسیده است."
	},

    "the 100":{
		image:"images/100.jpg",
		 genre:"درام ، علمی تخیلی",
        country:"آمریکا",
		year:"2014",
        rate:"7.5",
        actors:"Eliza Taylor,Paige Turco,Thomas McDonell,Eli Goree",
        story:" 97 سال بعد از جنگ اتمی بزرگ که تمدن را بر روی زمین از بین میبرد. انسان های باقی مانده که در فضاپیمای بزرگی در فضا زندگی می کنند تصمیم میگیرند 100 نوجوان مجرم و خاطی را به زمین بفرستند تا بتوانند دوباره جمعیت را روی زمین گسترش دهند"
	},

    "from":{
		image:"images/from.jpg",
		 genre:"ترسناک ، علمی تخیلی",
        country:"امریکا",
		year:"2022",
        rate:"7.8",
        actors:":Harold Perrineau,Catalina Sandino Moreno,Eion Bailey,Ricky He",
        story:" داستان شهری اسرارآمیز و ترسناک در آمریکا که هر کسی را که وارد آن می شود، به دام می اندازد. این در حالی است که ساکنان آنجا به دنبال راهی برای رفتن از شهر هستند و باید از هر خطری جان سالم به در ببرند، "
    },

     "Peaky Blinders":{
		image:"images/peaky.jpg",
		 genre:"درام ، جنایی",
        country:"انگلستان",
		year:"2013",
        rate:"8.8",
        actors:"Tom Hardly ,Cillian Murphy ,Paul Anderson, Helen McCrory",
        story:" ...روایتی جذاب از یک خانواده گنگستر ساکن بیرمنگام انگلیس در اوایل قرن بیستم با محوریت رییس خشن آنها تامی شلبی و"
    },

    "interstellar":{
		image:"images/interstellar.jpg",
		 genre:"درام ، علمی تخیلی ، ماجرایی",
        country:"امریکا",
		year:"2014",
        rate:"8.6",
        actors:":Matthew McConaughey,Jessica Chastain, Anne Hathaway ,Matt Damon",
        story:"بلایای طبیعی، قحطی و خشکسالی آینده زمین را تهدید می کنند. تنها یک راه برای نجات بشر وجود دارد: سفر میان ستاره ای. یک کرم چاله تازه کشف شده دور از منظومه شمسی، به گروهی از فضانوردان اجازه می دهد تا به جایی بروند که هنوز پای هیچ انسانی به آنجا نرسیده است، شاید آنها بتوانند سیاره ای را پیدا کنند که مناسب برای زندگی انسان ها باشد. اما با وقوع اتفاقات غیر قابل پیشبینی نقشه ها بهم می ریزد "
    },

     "Iron man":{
		image:"images/iron.jpg",
		 genre:"اکشن ، علمی تخیلی",
        country:"امریکا",
		year:"2008",
        rate:"7.9",
        actors:"Robert Downey , JrTerrence Howard ,Jeff Bridges ,Gwyneth Paltrow",
        story:"مهندس و صنعتگر بسیار ثروتمند به نام تونی استارک، در کشور افغانستان به اسارت نیروهای دشمن درمی‌آید. اما با استفاده از نبوغ فوق‌العاده خود، از آن مخمصه جان سالم به در می‌برد و لباسی منحصر بفرد مجهز به سلاح‌های فوق‌پیشرفته را تولید می‌کند "
    },

    "John Wick":{
		image:"images/john.jpg",
		 genre:"اکشن ،جنایی",
        country:"امریکا",
		year:"2014",
        rate:"7.4",
        actors:"Keanu Reeves ,Ian McShane ,Lance Reddick ,Bridget Moynahan",
        story:"مردی به نام جان ویک که پس از ازدواج با همسرش، شغل آدم‌کشی را رها کرده‌است، برای از پای درآوردن گانگسترهایی که سگش را به قتل رسانده‌اند، از هیچ تلاشی فروگذار نمی‌کند "
    },
};

function showMovie(name){

    var movie = movieData[name];

    document.getElementById("modalTitle").innerHTML = name;
    document.getElementById("modalImage").src = movie.image;
    document.getElementById("modalGenre").innerHTML = "ژانر: " + movie.genre;
    document.getElementById("modalCountry").innerHTML = "کشور: " + movie.country;
	document.getElementById("modalYear").innerHTML = "سال تولید: " + movie.year;
    document.getElementById("modalRate").innerHTML = "امتیاز: " + movie.rate;
    document.getElementById("modalActors").innerHTML = "بازیگران: " + movie.actors;
    document.getElementById("modalStory").innerHTML = movie.story;

    document.getElementById("movieModal").style.display = "block";
}

function closeModal(){
    document.getElementById("movieModal").style.display = "none";
}