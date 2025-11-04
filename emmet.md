
# Эммет-инструкции по страницам (вариант 14 — Волноваха)

Главная (index.html)
html:5>body>header.site+main#main>(section.hero>.hero-text>h1+p.lead+.actions>a.btn*2+p+p+p)+.hero-media>img^^aside.fact+section.grid>article.card*3>h3+p^section#gallery.gallery>figure*6>img+figcaption^^section.grid>article.card*2>h3+p+div.card>iframe^^footer.site

История (history.html)
html:5>body>header.site+main#main>h1+p+table.events>(thead>tr>th*3)+(tbody>tr*11>td*3)+aside.fact>dl>(dt+dd)*2^section.grid>article.card*2>h2+p^^footer.site

Инфраструктура (infrastructure.html)
html:5>body>header.site+main#main>h1+section.grid>article.card*3>h2+p+ul>li*3^^section.grid>article.card*2>h2+p+(iframe)+(audio>source)+(video>source)^footer.site

Культура (culture.html)
html:5>body>header.site+main#main>h1+section.grid>article.card*3>h2+p^section.grid>article.card*2>(h3+blockquote+p.cite)+(h3+dl>(dt+dd)*2)^^footer.site

Связь (contact.html)
html:5>body>header.site+main#main>h1+form.contact>(.row>p*2>label+input)+fieldset>legend+(label>input:radio)*3^p>label+select>option*3^p>label+textarea^p>label+input:url^p>label+input:list^datalist>option*3^.actions>button*2^^footer.site

О разработчике (about.html)
html:5>body>header.site+main#main>h1+section.grid>article.card*3>(figure>img+figcaption)+p+ul>li*3+div>div*3>meter^^footer.site
