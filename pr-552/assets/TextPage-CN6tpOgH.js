import{n as e}from"./rolldown-runtime-WkwZ5CU-.js";import{t}from"./react-BbggMMhK.js";import{u as n}from"./main-BIV-xzXU.js";import{D as r,k as i,t as a}from"./ViewTop-COxxNiPI.js";import{t as o}from"./jsx-runtime-BZi9cxqW.js";var s=e(t()),c=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>How to play – Scorch</title>
    <meta
      name="description"
      content="How to play Scorch, the artillery game for the browser: the three ways to play, aiming and firing, wind, the shop between the rounds, the keys and tips for a first game."
    />
    <meta name="theme-color" content="#101018" />
    <meta name="google-adsense-account" content="ca-pub-8314941610092575" />
    <!-- The paths are relative, so that the page works at /how-to-play/ and in the previews at /pr-N/how-to-play/ -->
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
    <link rel="stylesheet" href="../pages/pages.css" />
    <!--page:head-->
  </head>
  <!--
    How the game is played, as a page of the site (client/pages/site.ts). It tells what README.md and docs/PLAN.md
    tell of the game, for a player: when the game changes, this page changes with them.
  -->
  <body>
    <!--page:nav-->
    <main>
      <h1>How to play</h1>
      <p class="lead">
        Scorch is an artillery game: tanks on a landscape, each with a gun, an angle and a power to set. Hit the others
        before they hit you, earn money for it, and spend the money on bigger weapons for the next round.
      </p>
      <p>
        It is played in a browser, on a computer, a tablet or a phone. It is free, and it needs no installing and no
        account. <a href="../">Open the game</a> and choose a way to play, or start with Learn to play in its main menu:
        seven short missions that teach aiming, the wind, the shop, driving and shields by playing them.
      </p>

      <figure>
        <img
          src="../../docs/screenshots/hotseat-round.jpg"
          width="1920"
          height="1080"
          alt="A round of Scorch on a big screen: tanks on hills under a night sky, and a shot in the air."
        />
        <figcaption>A round of a hotseat game on the big screen.</figcaption>
      </figure>

      <h2>Three ways to play</h2>
      <h3>Single player</h3>
      <p>
        One player against computer tanks, in the browser alone: it works without a connection to the server of the
        game. The computer players are the seven kinds of Scorched Earth, from the Moron, which picks an angle and a
        power and shoots, to the Cyborg, which counts the wind and goes for the tanks that are weak or winning. Each
        opponent can be of a kind of its own, or Unknown, which is one of the seven and does not tell which.
      </p>
      <h3>Hotseat</h3>
      <p>
        A game for one room. One big screen, a TV, a laptop or a projector, shows the field, and two to ten players join
        it with their phones: by scanning the QR code on the screen, or by typing its code of six characters on the main
        menu of the game. The phones are the controllers, and everyone watches the same screen. The screen can be cast
        to a TV with Chromecast or Google TV from Chrome on a computer.
      </p>
      <figure>
        <img
          class="upright"
          src="../../docs/screenshots/hotseat-phone.jpg"
          width="780"
          height="1688"
          alt="A phone as the controller of a hotseat game: a dial for the angle and the power, the weapon and a FIRE button."
          loading="lazy"
        />
        <figcaption>A phone as the controller of a hotseat game.</figcaption>
      </figure>
      <h3>Online</h3>
      <p>
        Everyone plays on a device of their own, which shows both the field and the controls. A game is public, in the
        list of online games for anyone to join, or private, joined only with its link or its code. Another device can
        also watch a game without playing in it, for example a TV in the room of one of the players.
      </p>
      <figure>
        <img
          src="../../docs/screenshots/online-phone.jpg"
          width="1688"
          height="780"
          alt="An online game on a phone held sideways: the field on the left and the controls on the right."
          loading="lazy"
        />
        <figcaption>An online game on a phone held sideways.</figcaption>
      </figure>

      <h2>A game from start to end</h2>
      <ol>
        <li>
          <strong>The lobby.</strong> The players join and choose a name, a colour and a type of tank. The host sets up
          the game: how many rounds, how the turns go, the money, the physics, the land, the walls and the sky.
        </li>
        <li>
          <strong>The shop.</strong> Everyone buys weapons and accessories on their own device, all at the same time and
          in private. There is a shop before the first round only when the game starts with money.
        </li>
        <li><strong>A round.</strong> It is played until one tank is left, or none.</li>
        <li>
          <strong>The result.</strong> Points and money for the damage done, for the tanks destroyed and for staying
          alive, and interest on the money that was saved.
        </li>
        <li>
          The shop, a round and its result are repeated for as many rounds as the game has, ten unless the host chooses
          otherwise. Then the final standings tell who won.
        </li>
      </ol>

      <h2>Aiming and firing</h2>
      <p>A shot has three things to set, and the wind to think about:</p>
      <ul>
        <li>
          <strong>The angle</strong> of the turret, from flat along the ground to straight up, to either side. A high
          angle sends the shot over a hill; a low one is fast and hard to block.
        </li>
        <li>
          <strong>The power.</strong> The more power, the further the shot flies. A tank can fire only as hard as it has
          energy left: a damaged tank shoots shorter.
        </li>
        <li>
          <strong>The weapon.</strong> The Baby Missile is free and never runs out. Everything else is bought in the
          shop, and what each does is on the page <a href="../weapons/">Weapons</a>.
        </li>
        <li>
          <strong>The wind</strong> pushes every shot sideways while it flies. Its direction and strength are shown at
          the top of the field. Against the wind a shot needs more power, with the wind less.
        </li>
      </ul>
      <p>
        Nobody hits with the first shot. See where it lands, change one thing, the angle or the power, and fire again. A
        Tracer, sold in the shop, shows the path of a shot without spending a real weapon on it.
      </p>

      <h2>How the turns go</h2>
      <p>The host chooses one of three ways, and all of them work in every way of playing:</p>
      <ul>
        <li>
          <strong>Classic.</strong> One player at a time aims and fires, the shot lands, the dirt falls and the turn
          passes on. A turn clock keeps the game from getting stuck: when the time runs out, the turn is skipped.
        </li>
        <li>
          <strong>Live.</strong> Everyone aims and fires at the same time. After a shot the tank reloads, for a time
          that depends on the weapon: a Baby Missile is ready again soonest, a Nuke takes long.
        </li>
        <li>
          <strong>Synchronous.</strong> Everyone sets a shot and gets ready, and when all are ready the shots go off
          together.
        </li>
      </ul>

      <h2>The land</h2>
      <p>
        The ground is not a backdrop. An explosion takes a bowl out of it, and the dirt above falls. A tank falls when
        the ground under it goes, and the fall hurts unless it has a parachute. Dirt weapons bury a tank or build a
        wall, riot bombs dig a buried tank out, diggers hollow out a hill, and napalm runs down a slope and burns in the
        valley under it. The land of every round is new: gentle slopes, rolling hills, ridges, canyons, mesas or dunes.
      </p>
      <p>
        The edges of the field are open, or walls that a shot explodes against, bounces off or passes through to the
        other side, by the settings of the game. The sky can do harm too, when the host has chosen so.
      </p>

      <h2>Money and the shop</h2>
      <p>
        Money comes from damage and from winning, and it earns interest between the rounds, so saving for a few rounds
        is a choice of its own. The shop sells weapons, and accessories that keep a tank alive: shields that take the
        damage of explosions, parachutes for falls, batteries that give energy back, fuel to drive out of a bad place,
        and guidance systems that steer a shot to its target. What is not used can be sold back, for less than it cost.
      </p>
      <figure>
        <img
          src="../../docs/screenshots/single-player.jpg"
          width="1440"
          height="900"
          alt="A single player game on a computer: the field with the controls under it."
          loading="lazy"
        />
        <figcaption>A single player game against computer tanks.</figcaption>
      </figure>

      <h2>The controls</h2>
      <p>
        On a phone the angle is a dial that is dragged, the power a slider, and both have buttons for small steps. The
        weapon is chosen from a list, and FIRE fires. On a computer the keys are those of Scorched Earth:
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">Key</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Left and right arrow</td>
            <td>Turn the turret</td>
          </tr>
          <tr>
            <td>Up and down arrow</td>
            <td>More and less power; with Shift in small steps, with Page Up and Page Down in large ones</td>
          </tr>
          <tr>
            <td>Space or Enter</td>
            <td>Fire</td>
          </tr>
          <tr>
            <td>Tab</td>
            <td>The next weapon; with Shift the one before</td>
          </tr>
          <tr>
            <td>A and D</td>
            <td>Drive the tank left and right, when it has fuel</td>
          </tr>
          <tr>
            <td>S and E</td>
            <td>Choose a shield, and put it up</td>
          </tr>
          <tr>
            <td>B</td>
            <td>Use a battery</td>
          </tr>
          <tr>
            <td>G</td>
            <td>Choose a guidance system for the next shot</td>
          </tr>
          <tr>
            <td>I or T</td>
            <td>Open the inventory</td>
          </tr>
          <tr>
            <td>F1</td>
            <td>Open the System Menu</td>
          </tr>
          <tr>
            <td>Pause</td>
            <td>Pause a single player game, and go on with it</td>
          </tr>
        </tbody>
      </table>
      <p>
        A game controller plays single player and online games too: the right stick aims and sets the power, the left
        stick drives the tank, and the right trigger fires. The Settings page of the game lists every button.
      </p>

      <h2>Tips for a first game</h2>
      <ul>
        <li>Change one thing between two shots. Changing both the angle and the power teaches nothing.</li>
        <li>Look at the wind before every shot: with Changing Wind on, it moves during a round.</li>
        <li>A tank in a valley is easy to reach with a Roller or with Napalm. Do not stay in one.</li>
        <li>A big explosion reaches far. Never fire a Nuke at a tank next to your own.</li>
        <li>Buy a few parachutes early. Losing the ground under the tank is the most common way to lose energy.</li>
        <li>
          A shield has to be up before the shot lands. Put it up on your own turn, not after the others have aimed.
        </li>
        <li>A tank with little energy cannot fire far. Use a battery, or drive closer.</li>
      </ul>
      <p><a class="play" href="../">Play the game</a></p>
    </main>
    <!--page:foot-->
  </body>
</html>
`,l=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>The history of Scorched Earth, and Scorch – Scorch</title>
    <meta
      name="description"
      content="Scorched Earth, the DOS artillery game of the 1990s, and how Scorch brings it to the browser decades later: what was measured from the original, and what is new."
    />
    <meta name="theme-color" content="#101018" />
    <meta name="google-adsense-account" content="ca-pub-8314941610092575" />
    <!-- The paths are relative, so that the page works at /history/ and in the previews at /pr-N/history/ -->
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
    <link rel="stylesheet" href="../pages/pages.css" />
    <!--page:head-->
  </head>
  <!--
    The original game and how Scorch follows it, as a page of the site (client/pages/site.ts). What it tells of
    the original is what docs/ORIGINAL.md has from its manual and from running it; what it tells of Scorch is what
    docs/PLAN.md and README.md tell. Nothing here is told that those do not hold up.
  -->
  <body>
    <!--page:nav-->
    <main>
      <h1>From Scorched Earth to Scorch</h1>
      <p class="lead">
        Scorch is made after one game: Scorched Earth, a shareware game for DOS by Wendell Hicken, which called itself
        "The Mother of All Games". This is what that game was, why it is still remembered, and how Scorch carries it on,
        more than thirty years later.
      </p>

      <h2>A simple idea</h2>
      <p>
        The idea of an artillery game is older than Scorched Earth. Two guns stand on a landscape, each player sets an
        angle and a power, and the shell flies as a thrown stone does. Games of this kind were written for the home
        computers of the late 1970s and the 1980s, often as a few lines of BASIC: numbers typed in, a dotted arc drawn,
        a hit or a miss.
      </p>
      <p>
        Scorched Earth took that idea and gave it everything else. Its first version came out in 1991, and the one that
        is remembered best, version 1.5, in 1995. It was shareware: the game was passed on freely from one computer to
        the next, on floppy disks and bulletin boards, and those who liked it could pay its author for the registered
        version.
      </p>

      <h2>What made it different</h2>
      <p>What the original could do reads as a long list even now:</p>
      <ul>
        <li>
          <strong>Up to ten tanks</strong> in one game, each a person or the computer, with everyone taking their turn
          at the same keyboard.
        </li>
        <li>
          <strong>Land that could be destroyed.</strong> Every explosion took a piece out of the ground, the dirt above
          fell, and a tank that lost its footing fell with it and was hurt by the fall. By the end of a round the
          landscape was not the one the round began with.
        </li>
        <li>
          <strong>An arsenal instead of one shell.</strong> Missiles and nukes, warheads that split in the air, rollers
          that ran downhill, diggers and sandhogs that tunnelled under a hill, napalm that flowed into the valleys,
          weapons that only threw dirt or took it away, lasers and plasma.
        </li>
        <li>
          <strong>Money.</strong> Damage and wins paid, the money earned interest between the rounds, and a shop sold
          the arsenal and the means to survive it: shields, parachutes, batteries, fuel and guidance systems. A long
          game became a matter of what to buy and when.
        </li>
        <li>
          <strong>Computer players with characters.</strong> Seven kinds, from the Moron, which fired at random, to the
          Cyborg, which counted the wind and went for those who had attacked it, and an eighth, Unknown, which hid which
          of them it was.
        </li>
        <li>
          <strong>Settings for nearly everything.</strong> Menus for the economy, the physics, the landscape, the play
          options and the weapons: gravity, the viscosity of the air, wind that changed, walls that bounced shots back
          or wrapped them around, three ways for the turns to go, teams, and tanks that taunted each other in speech
          bubbles.
        </li>
      </ul>
      <p>
        None of it needed more than a PC of its day and a VGA screen. It was a game for a room full of people around one
        computer, where the turn passed from hand to hand and every shot had an audience.
      </p>

      <h2>Why it stayed</h2>
      <p>
        A round of Scorched Earth is never played twice. The land is new each time, the wind changes, and one shot can
        turn a round: a tank drops into the hole of somebody else's explosion, a roller finds the wrong valley, a nuke
        reaches the one who fired it. Skill matters, since a good player finds the range in two shots, but so does luck,
        which keeps the game open to someone who plays it for the first time.
      </p>
      <p>
        The artillery games that came after it took the same things further: land that is blown apart, a long list of
        odd weapons, and the wind. For many who had a PC in the 1990s, Scorched Earth is the game they played with
        friends before any of them had a network to play over.
      </p>

      <h2>Decades later</h2>
      <p>
        The original still runs, in an emulator of DOS. But the room around it has changed. The one shared keyboard is
        gone: everyone has a phone in their pocket, the screen in the room is a TV, and the friends to play with are as
        often somewhere else. Scorch is an answer to that. It is the same game, rebuilt for the browser, so that it
        starts from a link and needs no installing and no account.
      </p>
      <ul>
        <li>
          <strong>Hotseat</strong> is the room around one screen again. The field is on a TV or a laptop, and the phones
          of the players are the controllers, joined by a QR code.
        </li>
        <li><strong>Online</strong> is what the original never had: everyone on a device of their own.</li>
        <li>
          <strong>Single player</strong> has the computer players of the original, by their names, from Moron to Cyborg.
        </li>
      </ul>

      <h2>True to the original</h2>
      <p>
        Scorch does not try to be a game of its kind. It tries to be this one. Where the original does something in a
        certain way, Scorch does it that way, and the way is measured, not remembered. Version 1.5 was run in an
        emulator with the same keys pressed at the same moments, its screen was recorded, and the recordings were
        measured frame by frame: how a shot flies, what the wind and the gravity do to it, how large each explosion is
        and how long it lasts, how dirt falls, how napalm flows, how a roller rolls, how a sandhog digs, and how a tank
        that is destroyed goes.
      </p>
      <p>
        The settings of a game are those of the menus of the original, in the same groups and the same order. The
        weapons and the accessories are its whole arsenal, with its prices and its sizes. The three ways for the turns
        to go are its Sequential, Synchronous and Simultaneous modes, and the keys of a round on a computer are its
        keys.
      </p>
      <p>
        What Scorch does not take is anything of the original's files. Its graphics, its sounds, its music and its texts
        are its own, made for it. The lines the tanks say are new, as those of the original are its author's. Only the
        small icons of the weapons in the shop follow the original, cell by cell, drawn again as sharp shapes.
      </p>

      <h2>Where it differs, on purpose</h2>
      <table>
        <thead>
          <tr>
            <th scope="col">Scorched Earth</th>
            <th scope="col">Scorch</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Everyone at the same keyboard</td>
            <td>Everyone has a device: a phone as a controller, or a browser of their own</td>
          </tr>
          <tr>
            <td>Play in one room only</td>
            <td>Hotseat in one room, online anywhere, and single player</td>
          </tr>
          <tr>
            <td>Buying on the shared screen, one player at a time</td>
            <td>The shop is on each player's own device: everyone buys at once, and in private</td>
          </tr>
          <tr>
            <td>A simultaneous mode with reduced controls, as the keyboard was shared</td>
            <td>A live mode with all the controls, where each weapon has a reload time of its own</td>
          </tr>
          <tr>
            <td>Computer players in every game</td>
            <td>Computer players in single player only: the other games are between people</td>
          </tr>
          <tr>
            <td>A player whose tank is destroyed waits for the round to end</td>
            <td>A destroyed tank can still talk: its player writes speech bubbles over the wreck</td>
          </tr>
        </tbody>
      </table>
      <p>
        Some things are new because a browser and a big screen make them possible: the land of a round has a form, from
        gentle slopes to canyons and dunes; the field is drawn with as many pixels as the screen has; a game can be
        watched on a TV by those who do not play; and a tutorial of seven missions teaches the game to those who never
        met the original.
      </p>

      <h2>Still being made</h2>
      <p>
        Scorch is worked on all the time, and every change is a version with a line on the page
        <a href="../whats-new/">What's new</a>. Its source is open, at
        <a href="https://github.com/jussikinnula/scorch">github.com/jussikinnula/scorch</a>, with the notes of what was
        measured from the original and what is Scorch's own.
      </p>
      <p>
        Scorch is not made by the author of Scorched Earth and has no connection to him. It is made by someone who
        played his game, and wanted to play it again with friends.
      </p>
      <p><a class="play" href="../">Play the game</a></p>
    </main>
    <!--page:foot-->
  </body>
</html>
`,u=`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Privacy – Scorch</title>
    <meta
      name="description"
      content="What Scorch counts of its players, how its ads use cookies, and what it keeps on your device."
    />
    <meta name="theme-color" content="#101018" />
    <!-- The paths are relative, so that the page works at /privacy/ and in the previews at /pr-N/privacy/ -->
    <link rel="icon" type="image/svg+xml" href="../favicon.svg" />
    <link rel="stylesheet" href="./privacy.css" />
  </head>
  <!--
    The privacy policy of the game, a page of its own: the policy of the ads must be at an address of its own,
    which a view in the hash of the address is not. It is the only text of it; the game links here (#/privacy too).
    It has no scripts: nothing is counted and no ads are loaded on it.
  -->
  <body>
    <main>
      <h1>Privacy</h1>
      <p class="updated">Scorch, an artillery game at scorch.mobile. Updated 20 December 2026.</p>

      <h2>Analytics</h2>
      <p>
        To know how many play and how, the game counts the pages that are opened, those of text beside the game too, and
        a few events of a game: a game started, a round played, a game finished, the shop used, a phone joined, with
        whether the game is single player, hotseat or online. It is counted with Umami (umami.is), which sets no cookies
        and stores nothing on your device.
      </p>
      <p>
        With each count Umami sees what any website sees: the kind of browser and device, the country, and the page that
        linked here. Your address on the network is used for the country and not stored. Nothing else is counted: not
        your name, not the code of a game, not what you write. What is counted cannot be tied to you.
      </p>

      <h2>Ads</h2>
      <p>
        The ads pay for the server of the game. They come from Google AdSense, and are shown only in the pauses of the
        game, never during a round and never on a hotseat phone, and under the text of the pages beside the game, such
        as How to play. Google may use cookies and what it knows of your browser to choose the ads. How Google uses that
        is told at
        <a href="https://policies.google.com/technologies/partner-sites">policies.google.com</a>.
      </p>
      <p>
        In the EU, the UK and Switzerland Google asks first, in a message of its own, what it may do, and sets no
        cookies for the ads until you have chosen. You can change what you chose at any time with Privacy choices on the
        main menu of the game. The counting of the game above is not part of it: it sets no cookies, whatever you
        choose.
      </p>

      <h2>Errors</h2>
      <p>
        When something goes wrong in the game, a report of the error goes to Sentry (sentry.io), so that it can be
        fixed: what failed and where in the code, the kind of browser and device, the version of the game and the page
        it happened on, without the code of a game. A report sets no cookies and does not hold your address on the
        network, your name or anything you write.
      </p>
      <p>
        With a report of an error goes a replay of the last moments of the page before it, made so that it shows no text
        and no pictures: every text is covered, and the field of the game is not in it. Nothing is recorded of a visit
        with no error.
      </p>

      <h2>On this device</h2>
      <p>
        The game remembers your name, your tank and your sound settings in the storage of this browser, so that you need
        not give them again. They stay on this device and are not sent anywhere but to the game you join.
      </p>
    </main>
    <!-- Outside the text, which scrolls by itself: the way back is always in sight -->
    <p class="back"><a href="../">Back to the game</a></p>
  </body>
</html>
`,d=`/pr-552/assets/hotseat-phone-DeEb4V1c.jpg`,f=`/pr-552/assets/hotseat-round-DEn7Knot.jpg`,p=`/pr-552/assets/online-phone-lbqJdn76.jpg`,m=`/pr-552/assets/single-player-BB1V1Vps.jpg`,h={"how-to-play":c,history:l,privacy:u},g={"hotseat-phone.jpg":d,"hotseat-round.jpg":f,"online-phone.jpg":p,"single-player.jpg":m},_={"../":i({view:`home`}),"../how-to-play/":i({view:`how-to-play`}),"../history/":i({view:`history`}),"../privacy/":i({view:`privacy`}),"../weapons/":i({view:`reference`}),"../whats-new/":i({view:`changelog`})};function v(e){let t=new DOMParser().parseFromString(h[e],`text/html`).querySelector(`main`),n=t.querySelector(`h1`),i=n.textContent.trim();n.remove(),t.querySelector(`.play`)?.closest(`p`)?.remove();for(let e of t.querySelectorAll(`a[href]`)){let t=e.getAttribute(`href`),n=_[t];e.setAttribute(`href`,n??(t.startsWith(`../`)?r(t.slice(3)):t)),n||(e.setAttribute(`target`,`_blank`),e.setAttribute(`rel`,`noreferrer`))}for(let n of t.querySelectorAll(`img`)){let t=n.getAttribute(`src`).split(`/`).pop();if(!g[t])throw Error(`The page ${e} has a picture that the application does not have: ${t}`);n.setAttribute(`src`,g[t])}for(let e of[3,2])for(let n of t.querySelectorAll(`h${e}`)){let t=n.ownerDocument.createElement(`h${e+1}`);t.append(...n.childNodes),n.replaceWith(t)}return{title:i,html:t.innerHTML}}var y=o();function b({view:e}){let{title:t,html:r}=(0,s.useMemo)(()=>v(e),[e]);return(0,y.jsxs)(`section`,{className:`view changelog`,children:[(0,y.jsx)(n,{}),(0,y.jsx)(a,{title:t,close:!0}),(0,y.jsxs)(`div`,{className:`changelog__list text-page`,children:[e===`privacy`&&(0,y.jsxs)(`p`,{children:[(0,y.jsx)(`strong`,{children:`The application has no ads, counts nothing and sends no reports of errors: what is told of them here is about the website.`}),` `,`It looks for its new versions in GitHub when it starts and every hour, and GitHub sees the address of your network then, as any site you visit does. What it remembers is kept in its own storage on this device, apart from that of your browser.`]}),(0,y.jsx)(`div`,{dangerouslySetInnerHTML:{__html:r}})]},e)]})}export{b as default};