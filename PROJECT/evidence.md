# Însemnări de lucru / Work notes · Bit & Byte Lab

Completați numai secțiunile corespunzătoare limbii grupei. Sunt suficiente câteva rânduri pentru fiecare observație.
Complete only the sections for your group's language. A few lines are enough.
Păstrați atât predicția formulată înaintea testului, cât și concluzia de după test, chiar dacă rezultatele vă contrazic predicția.
Keep your prediction before the test and your conclusion afterwards, even if they disagree.

## RO · S05

- Predicția mea înaintea rulării testului (intrare → rezultat așteptat): Clar am aplicat rezolvarea corecta.. nu exista nicio alta varianta.
- Rezultatul observat și comparația cu predicția: Predictia mea a fost corecta.
- Ce am modificat în lab.js și de ce: Am returnat in metoda toHex8 un format hexazecimal in uppercase cu un safeguard(adaug 0 la inceput) in cazul in care in urma conversiei apare un singur caracter.
- Confirmarea că modificarea apare în repository-ul meu după push: da

### Informații necesare pentru reluarea lucrului

- Adresa repository-ului meu (URL): https://github.com/Luca4302/BTI.git
- Folderul de pe calculator în care lucrez: BTI
- Etapa încheiată și ramura folosită: ?
- Prima verificare pe care o voi face la următorul seminar: 

## RO · S06

- Problema observată (intrare / rezultat așteptat / rezultat obținut): Nu este aplicata corect teoria in privinta conversiei cu complementul lui 2.
- Ipoteza mea înainte de a consulta Gemini: Trebuie modificata functia care converteste numerele in functie de 128.
- Resursa consultată: Gemini / răspunsul didactic de rezervă: Gemini
- O afirmație precisă din răspunsul consultat: Funcția este deja implementată, dar are un bug introdus intenționat la un caz-limită.
- Rezultatul pe care îl prezice această afirmație pentru testul ales: Cazul limita 128 nu este implementat corect.
- Testul (intrare / rezultat așteptat / rezultat obținut), înainte și după remediere, dacă este relevant:
- Concluzia mea: ce susțin rezultatele și ce nu pot demonstra: 128 era tratat gresit.
- Adresa sesizării (issue): https://github.com/Luca4302/BTI/issues/1
- Adresa cererii de modificare (pull request):?
- Confirmarea că am integrat PR-ul, am revenit pe ramura main și am actualizat copia locală prin pull:
- Prima verificare pe care o voi face în S07:

## RO · S07

- Varianta atribuită: A (paritate pară / even) / B (paritate impară / odd):
- Testul 1, intrarea 3 (doi biți cu valoarea 1): rezultat așteptat / rezultat obținut:
- Testul 2, intrarea 7 (trei biți cu valoarea 1): rezultat așteptat / rezultat obținut:
- Testul 3, intrarea invalidă 256: rezultat așteptat / rezultat obținut:
- Instrucțiuni de pornire și limitări relevante (actualizez și README):
- Dacă am solicitat clarificări unui instrument de inteligență artificială în S07: ce informații am folosit și cum le-am verificat:
- Adresa șablonului comun din care am creat repository-ul:

Salvați aceste însemnări înainte de commitul final. După ultimul push, verificați proiectul dintr-o clonă nouă.
În Moodle, consemnați identificatorul SHA al commitului final și rezultatul verificării din clona nouă. Nu înscrieți în acest fișier identificatorul commitului care îl conține: modificarea fișierului ar necesita un alt commit, cu un alt identificator.

## EN-GB · S05

- Prediction before running (input → expected result): 5 > 05, 128 > 80, 255 > FF (exactly two uppercase hexadecimal characters).
- Observed result and comparison with my prediction: My prediction matched the observed output, all hexadecimal tests passed (256/256 correct).
- What I changed in lab.js and why: In toHex8(u), I converted the number to base 16 using toString(16), converted letters to uppercase with toUpperCase(), and added padStart(2, '0') as a safeguard so single-digit results are accompanied with a leading 0 (5 > 05).
- Confirmation: the change appears in my repository after pushing: Yes, the commit and updated lab.js appear in my repository history on GitHub.

### What I need to resume work

- My repository URL: https://github.com/Luca4302/BTI
- Local folder: C:\Users\alexa\Documents\GitHub\BTI
- Completed stage and branch: S05 - Hexadecimal, branch main
- First check at the next seminar: Run git status and git pull to confirm I have the latest version on main, then open PROJECT/tests.html on stage S06.

## EN-GB · S06

- Observed problem (input / expected / observed): Two's complement conversion fails at the boundary value 128.
- My hypothesis before consulting Gemini: The threshold condition in asSigned8(u) does not handle the boundary value 128 correctly.
- I used: Gemini / prepared fallback response: Gemini
- One precise claim from that response: asSigned8(u) contains a boundary bug where it checks u > 128 instead of u >= 128, so 128 does not enter the u - 256 branch.
- What the claim predicts for my chosen test: For input 128, the function returns 128 before the fix and -128 after changing the condition to u >= 128.
- Test (input / expected / observed), before and after the fix if relevant: Before fix: 128 / -128 / 128 (Failed, 255/256). After fix: 128 / -128 / -128 (Passed, 256/256).
- My conclusion: what the results support and what they do not prove: The results support that 128 was mishandled due to the strict comparison and confirm all 256 values in [0, 255] now pass for asSigned8. 
- Issue URL: https://github.com/Luca4302/BTI/issues/1
- Pull request URL: [LINK_PR]
- Confirmation: I merged the PR, switched to main and pulled:Yes, I merged the PR into main, switched back to main, and updated my local copy with pull.
- First check in S07: Open PROJECT/tests.html on stage S07. Parity with my assigned variant and check git status to confirm a clean working tree.

## EN-GB · S07

- Assigned variant: A (even) / B (odd):
- Test 1, input 3 (two 1 bits): expected / observed result: [If A: 0 / 0 | If B: 1 / 1]
- Test 2, input 7 (three 1 bits): expected / observed result: [If A: 1 / 1 | If B: 0 / 0]
- Test 3, invalid input 256: expected / observed result: ERROR / ERROR
- Run instructions and relevant limitations (also update README): Open PROJECT/index.html and PROJECT/tests.html locally in a browser, no local server or external libraries are required. Limitations: only 8-bit integer inputs (0–255) are accepted and local test results are not submitted automatically to Moodle.
- If I requested AI clarification in S07: what I used and how I checked it: I asked Gemini for clarification on JavaScript syntax and parity rules, then verified the implementation by running the full test in PROJECT/tests.html.
- Address of the shared template from which I created my repository: https://github.com/antonioclim/BBS-bit-byte-starter

Save these notes before the final commit. After the last push, check the project from a fresh clone.
Put the final SHA and fresh-clone result in Moodle. Do not insert this file's own commit SHA here: editing it would create another version.
