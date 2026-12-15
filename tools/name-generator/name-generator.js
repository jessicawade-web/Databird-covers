/*
 * Databird business name generator
 * Runs fully in the visitor's browser: no API calls, nothing typed is sent or stored.
 * Loaded only on the Databird "business name ideas" posts by a small loader in the
 * Posts template footer code. The widget mounts inside the post body, right after
 * the "Free ... name generator" heading and its paragraph.
 */
(function () {
  'use strict';

  var NICHES = {
    'food-truck-names': {
      label: 'Food truck',
      kwHint: 'e.g. tacos, Maria, smoke',
      core: ['Taco', 'Grill', 'Street Kitchen', 'Bites', 'Smokehouse', 'Bowl', 'Burger', 'Dumpling', 'Wings', 'Skillet', 'Griddle', 'BBQ', 'Tortilla', 'Noodle', 'Sandwich', 'Fry', 'Crepe', 'Pizza', 'Biscuit', 'Curry'],
      ends: ['Truck', 'Co.', 'Kitchen', 'Wagon', 'Eats', 'on Wheels', 'Cart', 'Food Co.', 'Express', 'Street Eats'],
      famEnd: ['Kitchen', 'Food Truck', 'Eats', 'Street Kitchen', 'BBQ', 'Tacos', 'Grill'],
      adj: ['Golden', 'Rolling', 'Little', 'Hometown', 'Late Night', 'Sunday', 'Copper', 'Smoky', 'Lucky', 'Big', 'Wild', 'Sunny', 'Spicy', 'Fresh', 'Red'],
      catchy: ['Ember', 'Hatch', 'Rig', 'Lane', 'Window', 'Curb', 'Spark', 'Cinder', 'Salt', 'Pepper', 'Hustle', 'Fork', 'Rover', 'Route', 'Flame', 'Basil'],
      trade: ['truck','kitchen','eats','wagon','cart','express','food'],
      puns: ['Whisk Takers', 'Thyme Machine', 'Wheel Good Food', 'Feta Late Than Never', 'Dill With It', 'Fry Society', 'Lunch Box Office', 'Souper Route', 'Crepe Expectations', 'Wrap Battle', 'Udon Know', 'Basil Instinct', 'Brisket Case', 'Rolling in the Dough', 'Spud Life', 'Gouda Times', 'Grill Seeker', 'Taco Bout It', 'Lettuce Eat', 'Bun Voyage', 'Nacho Average Truck', 'Pho Real', 'Bao Down', 'Curry Up', 'Pita Pan', 'Wok This Way', 'Seoul Food Truck', 'Holy Guacamole Truck']
    },
    'cleaning-business-names': {
      label: 'Cleaning business',
      kwHint: 'e.g. sparkle, Rosa, eco',
      core: ['Cleaning', 'Maids', 'Clean', 'Sparkle', 'Shine', 'Janitorial', 'Housekeeping', 'Polish', 'Spotless', 'Home Cleaning', 'Maid Service', 'Clean Team'],
      ends: ['Co.', 'Services', 'Cleaning Co.', 'Maid Service', 'Solutions', 'Pros', 'Team', 'Crew', 'Cleaning', 'Home Care'],
      famEnd: ['Cleaning', 'Cleaning Co.', 'Maid Service', 'Cleaning Services', 'Housekeeping'],
      adj: ['Bright', 'Fresh', 'Pure', 'Crystal', 'Golden', 'Simple', 'Clear', 'Neat', 'Gentle', 'Green', 'Sunny', 'True', 'Swift', 'Honest', 'Premier'],
      catchy: ['Sparkle', 'Shine', 'Gleam', 'Sweep', 'Breeze', 'Bubble', 'Polish', 'Glow', 'Mop', 'Lemon', 'Squeaky', 'Spruce', 'Spritz', 'Suds', 'Fresh Start'],
      trade: ['cleaning','maids','maid','clean','janitorial','housekeeping','services','home'],
      puns: ['Sweep Dreams', 'Mop Stars', 'Scrub Club', 'Clean Getaway', 'Neat Freaks Cleaning', 'Dust in Time', 'Tidy Up Buttercup', 'Shine On Cleaning', 'Clean Sweep Crew', 'Bucket List Cleaning', 'Squeaky Clean Team', 'Maid It Simple', 'Dust Til Dawn', 'The Mop Shop', 'Grime Fighters', 'Elbow Grease Co.', 'Spotless Minds Cleaning', 'Suds and Shine', 'Clean Slate Maids', 'Dust Bunny Busters']
    },
    'construction-company-names': {
      label: 'Construction company',
      kwHint: 'e.g. Carter, granite, remodel',
      core: ['Construction', 'Builders', 'Building', 'Contracting', 'Homes', 'Works', 'Structures', 'Framing', 'Concrete', 'Renovations', 'Remodeling', 'Build Co.'],
      ends: ['Construction', 'Builders', 'Co.', 'Contracting', 'Group', 'Construction Group', 'Building Co.', 'Works', 'Homes', 'Contractors'],
      famEnd: ['Construction', 'Builders', 'Contracting', 'Building Co.', 'Homes'],
      adj: ['Solid', 'Iron', 'Summit', 'Keystone', 'Granite', 'Cornerstone', 'Heritage', 'Pinnacle', 'True Line', 'Level', 'Benchmark', 'Northstar', 'Steadfast', 'Bedrock', 'Timber'],
      catchy: ['Anvil', 'Forge', 'Beam', 'Rebar', 'Plumb', 'Level', 'Keystone', 'Ironwood', 'Bedrock', 'Ridge', 'Trestle', 'Blueprint', 'Brick', 'Steel', 'Mortar'],
      trade: ['construction','builders','building','contracting','contractors','homes','structures','renovations','remodeling','build','group','works'],
      puns: ['Hammer Time Builders', 'Nailed It Construction', 'Plumb Perfect Builders', 'On the Level Builders', 'Built Different Co.', 'Raising the Bar Construction', 'Brick by Brick Co.', 'Frame of Mind Builders', 'Measure Twice Construction', 'Stud Finders Construction', 'Sawdust and Sweat Co.', 'Foundation First Builders', 'Beam Team Construction', 'The Build Squad', 'Concrete Plans Co.', 'Rock Solid Builders', 'Walls and Wonders']
    },
    'lawn-care-business-names': {
      label: 'Lawn care',
      kwHint: 'e.g. green, Miller, mowing',
      core: ['Lawn', 'Lawn Care', 'Landscaping', 'Turf', 'Yard', 'Grounds', 'Gardens', 'Outdoor', 'Mowing', 'Lawns', 'Landscapes', 'Yard Care'],
      ends: ['Co.', 'Lawn Care', 'Landscaping', 'Services', 'Pros', 'Crew', 'Outdoor Services', 'Lawn Co.', 'Landscapes', 'Yard Care'],
      famEnd: ['Lawn Care', 'Landscaping', 'Lawn Co.', 'Landscapes', 'Yard Care'],
      adj: ['Green', 'Evergreen', 'Fresh Cut', 'Emerald', 'Clover', 'Oak', 'Maple', 'Sunny', 'Willow', 'Meadow', 'Prairie', 'Cedar', 'Golden', 'True', 'Tidy'],
      catchy: ['Blade', 'Clover', 'Sprout', 'Acre', 'Turf', 'Fern', 'Grove', 'Roots', 'Moss', 'Leaf', 'Meadow', 'Stripe', 'Ridge', 'Edge', 'Bloom'],
      trade: ['lawn','lawns','landscaping','landscapes','yard','grounds','gardens','mowing','outdoor','turf'],
      puns: ['Mow Better Lawns', 'Lawn Ranger', 'Mow Money Lawn Care', 'Grass Act', 'Turf’s Up', 'The Grass Is Greener', 'Lawn and Order', 'Mow Problems', 'Blade Runners Lawn Care', 'Hedge Fund Landscaping', 'Mow Town Lawn Care', 'Lawn Enforcement', 'Leaf It to Us', 'Sod Squad', 'Yard Vibes', 'Shear Genius Landscaping', 'Weed Be Good Lawn Care']
    },
    'trucking-company-names': {
      label: 'Trucking company',
      kwHint: 'e.g. Rivera, diesel, flatbed',
      core: ['Trucking', 'Freight', 'Logistics', 'Transport', 'Hauling', 'Express', 'Carriers', 'Lines', 'Freightways', 'Haul', 'Cargo', 'Transit'],
      ends: ['Trucking', 'Logistics', 'Transport', 'Freight', 'Express', 'Lines', 'Carriers', 'Hauling', 'Freight Co.', 'Freightways'],
      famEnd: ['Trucking', 'Transport', 'Freight', 'Hauling', 'Logistics'],
      adj: ['Iron', 'Highway', 'Interstate', 'Long Haul', 'Steel', 'Blue Line', 'Northbound', 'Frontier', 'Heartland', 'Coast to Coast', 'Eagle', 'Prairie', 'Summit', 'Midwest', 'Open Road'],
      catchy: ['Diesel', 'Axle', 'Gear', 'Mile', 'Route', 'Rig', 'Torque', 'Atlas', 'Convoy', 'Haul', 'Pike', 'Junction', 'Compass', 'Overdrive', 'Roadrunner'],
      trade: ['trucking','freight','logistics','transport','hauling','express','carriers','lines','freightways','haul','cargo','transit'],
      puns: ['Haul of Fame Trucking', 'Freight Expectations', 'Road Scholars Transport', 'Load Star Logistics', 'Ten-Four Transport', 'Big Rig Energy', 'Mile Marker Freight', 'Fifth Wheel Freight', 'Drive Time Logistics', 'Gear Up Transport', 'Long Haul Legends', 'Pedal Down Freight', 'Haul Right Trucking', 'Brake Even Logistics', 'In It for the Long Haul']
    },
    'electrical-company-names': {
      label: 'Electrical company',
      kwHint: 'e.g. Nguyen, solar, volt',
      core: ['Electric', 'Electrical', 'Power', 'Wiring', 'Volt', 'Current', 'Circuit', 'Spark', 'Energy', 'Amp', 'Electrical Services', 'Lighting'],
      ends: ['Electric', 'Electrical', 'Electric Co.', 'Electrical Services', 'Power', 'Electrical Contractors', 'Wiring', 'Electric & Solar', 'Energy', 'Electricians'],
      famEnd: ['Electric', 'Electrical', 'Electric Co.', 'Electrical Services', 'Electricians'],
      adj: ['Bright', 'Live Wire', 'Blue', 'Summit', 'Reliable', 'True', 'Northern', 'Precision', 'Copper', 'Lightning', 'Grounded', 'Clear', 'Prime', 'Spark', 'Bolt'],
      catchy: ['Volt', 'Amp', 'Ohm', 'Spark', 'Bolt', 'Watt', 'Arc', 'Current', 'Circuit', 'Flux', 'Lumen', 'Switch', 'Grid', 'Charge', 'Wire'],
      trade: ['electric','electrical','electricians','power','wiring','energy','lighting'],
      puns: ['Watt’s Up Electric', 'Ohm Sweet Ohm Electrical', 'Current Affairs Electric', 'Bright Idea Electrical', 'Live Wire Electric', 'Amped Up Electric', 'Spark Joy Electrical', 'The Outlet Pros', 'Wired Right Electric', 'Switched On Electric', 'Plugged In Electrical', 'Bolt From the Blue Electric', 'Power Trip Electric', 'Circuit Breakers Co.', 'Positively Charged Electric', 'Volt Face Electrical']
    },
    'painting-business-names': {
      label: 'Painting business',
      kwHint: 'e.g. fresh coat, Brooks, cabinets',
      core: ['Painting', 'Painters', 'Paint', 'Coatings', 'Finishes', 'Color', 'Brush', 'Decorating', 'Coat', 'Hue', 'Walls', 'Painting Co.'],
      ends: ['Painting', 'Painters', 'Painting Co.', 'Coatings', 'Finishes', 'Paint Co.', 'Painting & Decorating', 'Pro Painting', 'Paint Works', 'Color Co.'],
      famEnd: ['Painting', 'Painters', 'Painting Co.', 'Painting & Decorating', 'Paint Works'],
      adj: ['Fresh', 'Bold', 'Classic', 'Fine Line', 'Golden', 'Bright', 'Precision', 'Heritage', 'Crisp', 'Smooth', 'Sharp', 'Modern', 'Signature', 'True', 'Even'],
      catchy: ['Brush', 'Roller', 'Hue', 'Tint', 'Gloss', 'Satin', 'Canvas', 'Palette', 'Shade', 'Stroke', 'Tone', 'Primer', 'Swatch', 'Coat', 'Eggshell'],
      trade: ['painting','painters','paint','coatings','finishes','decorating','walls','color','works'],
      puns: ['Brush Strokes of Genius', 'Coat of Arms Painting', 'Two Coats Painting', 'Hue Done It', 'Paint It Forward', 'The Roll Models', 'Brush With Greatness', 'Wall Street Painters', 'Roll With It Painting', 'Prime Time Painting', 'Brushing Up Co.', 'Fresh Coat Crew', 'True Colors Painting', 'Shade Shifters', 'Roller Coasters Painting', 'Edge of Color']
    },
    'handyman-business-names': {
      label: 'Handyman',
      kwHint: 'e.g. Dave, fix, rentals',
      core: ['Handyman', 'Home Repair', 'Repairs', 'Fix-It', 'Home Services', 'Maintenance', 'Fix', 'Home Care', 'Odd Jobs', 'Toolbox', 'Property Care', 'Handy Work'],
      ends: ['Handyman', 'Home Repair', 'Handyman Services', 'Repairs', 'Home Services', 'Fix-It Co.', 'Maintenance', 'Home Solutions', 'Property Care', 'Handy Co.'],
      famEnd: ['Handyman', 'Home Repair', 'Handyman Services', 'Repairs', 'Home Services'],
      adj: ['Handy', 'Reliable', 'Honest', 'Trusty', 'Neighborly', 'Hometown', 'Steady', 'Ready', 'Quick', 'True', 'Good', 'Sturdy', 'Capable', 'Friendly', 'Square Deal'],
      catchy: ['Toolbox', 'Wrench', 'Level', 'Hammer', 'Bolt', 'Fix', 'Tinker', 'Rivet', 'Square', 'Chisel', 'Nail', 'Torque', 'Hinge', 'Plumb', 'Crafted'],
      trade: ['handyman','repair','repairs','fix-it','services','maintenance','solutions','care','home'],
      puns: ['Nailed It Repairs', 'Hammer Time Home Repair', 'The Fix Is In', 'Got It Handled Handyman', 'Honey Do Crew', 'Odd Job Squad', 'Jack of All Trades Repairs', 'Handy Dandy Services', 'Bolt and Bracket', 'Repair Bear', 'No Job Too Small Co.', 'Patch Perfect', 'The Fixers Guild', 'Measure Twice Handyman', 'Mend It Masters', 'Fix and Finish Co.']
    },
    'plumbing-business-names': {
      label: 'Plumbing business',
      kwHint: 'e.g. Patel, drain, clearwater',
      core: ['Plumbing', 'Plumbers', 'Pipe', 'Drain', 'Water', 'Flow', 'Pipeworks', 'Plumbing & Drain', 'Sewer', 'Plumbing & Heating', 'Water Heater', 'Pipe Co.'],
      ends: ['Plumbing', 'Plumbing Co.', 'Plumbers', 'Plumbing & Drain', 'Plumbing Services', 'Pipe Works', 'Plumbing & Heating', 'Drain Co.', 'Plumbing Pros', 'Water Works'],
      famEnd: ['Plumbing', 'Plumbing Co.', 'Plumbers', 'Plumbing & Heating', 'Plumbing & Drain'],
      adj: ['Clear Flow', 'Blue Water', 'True', 'Reliable', 'Fast', 'Honest', 'Precision', 'Summit', 'Copper', 'Rapid', 'Steady', 'Northern', 'Trusted', 'Fresh', 'Clearwater'],
      catchy: ['Flow', 'Pipe', 'Drain', 'Valve', 'Wrench', 'Torrent', 'Current', 'Copper', 'Tide', 'Spout', 'Brook', 'Fixture', 'Faucet', 'Basin', 'Gauge'],
      trade: ['plumbing','plumbers','pipe','pipeworks','drain','sewer','works','water','heater'],
      puns: ['Pipe Dreams Plumbing', 'Flush Royale', 'Drain Surgeons', 'The Leak Geeks', 'Plumb Crazy', 'Go With the Flow Plumbing', 'Pipe Down Plumbing', 'Drip Drop Plumbing', 'Clog Busters', 'Royal Flush Plumbing', 'Plunge Ahead Plumbing', 'A Flush Above', 'Tap Masters', 'Leak Seekers', 'Flow Pros', 'Pipe Up Plumbing']
    },
    'roofing-company-names': {
      label: 'Roofing company',
      kwHint: 'e.g. summit, Walsh, storm',
      core: ['Roofing', 'Roofers', 'Roof', 'Exteriors', 'Roof Systems', 'Restoration', 'Roofing & Gutters', 'Shingle', 'Rooftop', 'Roof Co.', 'Roof Repair', 'Metal Roofing'],
      ends: ['Roofing', 'Roofing Co.', 'Roofing & Exteriors', 'Roofers', 'Roof Systems', 'Roofing & Restoration', 'Exteriors', 'Roof Pros', 'Roofing Group', 'Roof Works'],
      famEnd: ['Roofing', 'Roofing Co.', 'Roofers', 'Roofing & Exteriors', 'Roof Works'],
      adj: ['Summit', 'Peak', 'Ridge', 'Crown', 'Topline', 'Apex', 'Skyline', 'True North', 'Shelter', 'Keystone', 'Ironclad', 'Heritage', 'Storm', 'Highpoint', 'Cornerstone'],
      catchy: ['Ridge', 'Peak', 'Apex', 'Crest', 'Gable', 'Shingle', 'Slate', 'Eave', 'Rafter', 'Truss', 'Pitch', 'Canopy', 'Summit', 'Crown', 'Dormer'],
      trade: ['roofing','roofers','roof','exteriors','systems','restoration','rooftop','works','repair'],
      puns: ['Raise the Roof Co.', 'Top Notch Roofing', 'Roof Over Your Head', 'Over the Top Roofing', 'Shingle All the Way Roofing', 'Through the Roof Roofing', 'Rooftop Rescue', 'Peak Performance Roofing', 'Gutter Done Exteriors', 'Sky High Roofers', 'The Roof Doctors', 'Shingle Minded Roofing', 'A Cut Above Roofing', 'Higher Ground Roofing', 'Top Shelf Roofing', 'Roof Raisers']
    }
  };

  var PLACES = ['Main Street', 'Hometown', 'Northside', 'Riverside', 'Valley', 'Lakeside', 'Metro', 'Old Town', 'Uptown', 'County Line', 'Southside', 'Bayside', 'Hillside', 'Midtown', 'Eastside'];
  var SAMPLE_NAMES = ['Rivera', 'Carter', 'Nguyen', 'Hayes', 'Patel', 'Sullivan', 'Morgan', 'Reyes', 'Walsh', 'Kim', 'Bennett', 'Ortiz'];
  var STYLES = [
    ['all', 'All styles'],
    ['classic', 'Classic'],
    ['catchy', 'Catchy'],
    ['local', 'Local'],
    ['family', 'Family'],
    ['fun', 'Fun']
  ];
  var PER_CLICK = 12;

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function titleCase(s) {
    return s.replace(/\S+/g, function (w) {
      if (w === '&') return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    });
  }
  function clean(s) {
    s = (s || '').replace(/[^A-Za-zÀ-ɏ0-9 &'’.-]/g, ' ').replace(/\s+/g, ' ').trim();
    if (s.length > 28) s = s.slice(0, 28).trim();
    return s ? titleCase(s) : '';
  }
  // Join words and drop repeats like "Taco Kitchen Kitchen" or "Roofing Roofing Co."
  function join(parts) {
    var out = [];
    var seen = {};
    var words = parts.join(' ').replace(/\s+/g, ' ').trim().split(' ');
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      var key = w.toLowerCase().replace(/[^a-z]/g, '');
      if (key && key.length > 2 && seen[key]) continue;
      if (key) seen[key] = true;
      out.push(w);
    }
    var name = out.join(' ');
    if (/^(&|Co\.|on)\b/.test(name)) return '';
    if (/ & ?$/.test(name)) return '';
    return name;
  }
  function poss(w) { return /s$/i.test(w) ? w + '’' : w + '’s'; }
  function sameLetter(list, word) {
    if (!word) return [];
    var c = word.charAt(0).toLowerCase();
    return list.filter(function (x) { return x.charAt(0).toLowerCase() === c; });
  }

  // Reject names that stack two trade words ("Austin Plumbing & Heating Plumbers")
  // or repeat a stem ("Smoke Electric Electrical"). Words after "&" are exempt.
  function valid(name, n) {
    var words = name.split(' ');
    if (words.length < 2 || words.length > 5) return false;
    var trades = 0;
    var stems = {};
    var afterAmp = false;
    for (var i = 0; i < words.length; i++) {
      var w = words[i].toLowerCase().replace(/[^a-z-]/g, '');
      if (words[i] === '&') { afterAmp = true; continue; }
      if (!w) continue;
      if (w.length > 3) {
        var st = w.slice(0, 5);
        if (stems[st]) return false;
        stems[st] = true;
      }
      if (!afterAmp && n.trade.indexOf(w) >= 0) trades++;
      afterAmp = false;
    }
    if (trades > 1) return false;
    // A bare generic ending ("Austin Pros", "Hillside Co.") says nothing about the trade.
    var last = words[words.length - 1].toLowerCase();
    if (trades === 0 && /^(co\.|pros|team|crew|services|solutions|group|cart)$/.test(last)) {
      var lower = ' ' + name.toLowerCase() + ' ';
      for (var k = 0; k < n.core.length; k++) {
        if (lower.indexOf(' ' + n.core[k].toLowerCase() + ' ') >= 0) return true;
      }
      return false;
    }
    return true;
  }

  // With a keyword, most names should use it; plain ideas fill the rest.
  function choose(plain, withKw) {
    if (withKw.length && Math.random() < 0.8) return pick(withKw)();
    return pick(plain)();
  }
  // Does the keyword read as a person's name ("Maria", "Patel") rather than a word
  // about the business ("tacos", "drain")? Only a capitalised word that is not in
  // this niche's own word lists counts as a name.
  function looksLikeName(raw, n) {
    var t = (raw || '').trim();
    if (!t || !/^[A-ZÀ-Þ]/.test(t)) return false;
    var words = t.split(/\s+/);
    if (words.length > 2) return false;
    for (var i = 0; i < words.length; i++) {
      if (!/^[A-ZÀ-Þ]/.test(words[i])) return false;
    }
    var vocab = ' ' + [].concat(n.core, n.ends, n.famEnd, n.adj, n.catchy, n.trade).join(' ').toLowerCase() + ' ';
    var w0 = words[0].toLowerCase().replace(/s$/, '');
    if (vocab.indexOf(' ' + w0) >= 0) return false;
    return true;
  }

  var MAKERS = {
    classic: function (n, kw, town, isName) {
      var r = [
        function () { return join([pick(n.adj), pick(n.core), pick(n.ends)]); },
        function () { return join([pick(n.adj), pick(n.ends)]); },
        function () { return join(['The', pick(n.adj), pick(n.core)]); }
      ];
      var k = [];
      if (kw) {
        k.push(function () { return join([kw, pick(n.ends)]); });
        k.push(function () { return join([kw, pick(n.core), pick(n.ends)]); });
        if (isName) k.push(function () { return join([poss(kw), pick(n.core), pick(n.ends)]); });
        if (!isName) k.push(function () { return join([pick(n.adj), kw, pick(n.ends)]); });
        if (!isName) k.push(function () { return join(['The', pick(n.adj), kw]); });
      }
      return choose(r, k);
    },
    catchy: function (n, kw, town, isName) {
      var r = [
        function () { return join([pick(n.catchy), '&', pick(n.catchy)]); },
        function () { return join([pick(n.catchy), pick(n.core)]); },
        function () { return join(['The', pick(n.catchy), pick(n.ends)]); },
        function () { return join([pick(n.catchy), pick(n.ends)]); }
      ];
      var k = [];
      if (kw && !isName) {
        k.push(function () { return join([kw, '&', pick(n.catchy)]); });
        k.push(function () { return join([pick(n.catchy), '&', kw]); });
        k.push(function () {
          var al = sameLetter(n.catchy.concat(n.adj), kw);
          return al.length ? join([pick(al), kw, pick(n.ends)]) : join([pick(n.catchy), kw, pick(n.ends)]);
        });
      }
      return choose(r, k);
    },
    local: function (n, kw, town, isName) {
      var place = town || pick(PLACES);
      var r = [
        function () { return join([place, pick(n.core), pick(n.ends)]); },
        function () { return join([place, pick(n.ends)]); },
        function () { return join([place, pick(n.adj), pick(n.ends)]); }
      ];
      var k = [];
      if (kw) {
        k.push(isName
          ? function () { return join([poss(kw), place, pick(n.ends)]); }
          : function () { return join([place, kw, pick(n.ends)]); });
      }
      return choose(r, k);
    },
    family: function (n, kw, town, isName) {
      // A keyword that is not a name becomes the product: "Rivera’s Tacos".
      if (kw && !isName) {
        var sur = pick(SAMPLE_NAMES);
        return pick([
          function () { return join([poss(sur), kw]); },
          function () { return join([poss(sur), kw, pick(n.ends)]); },
          function () { return join([poss(sur), kw, pick(n.ends)]); },
          function () { return join([sur, 'Family', kw, pick(n.ends)]); },
          function () { return join([sur, '& Sons', kw]); },
          function () { return join([sur, 'Brothers', kw, pick(n.ends)]); }
        ])();
      }
      var who = kw || pick(SAMPLE_NAMES);
      var r = [
        function () { return join([who, '& Sons', pick(n.famEnd)]); },
        function () { return join([who, '& Daughters', pick(n.famEnd)]); },
        function () { return join([who, 'Family', pick(n.famEnd)]); },
        function () { return join([who, 'Brothers', pick(n.famEnd)]); },
        function () { return join([who, pick(n.famEnd)]); },
        function () { return join([poss(who), pick(n.famEnd)]); },
        function () {
          var other = pick(SAMPLE_NAMES.filter(function (x) { return x !== who; }));
          return join([who, '&', other, pick(n.famEnd)]);
        }
      ];
      return pick(r)();
    },
    fun: function (n) { return pick(n.puns); }
  };

  function generate(n, kwRaw, townRaw, style, exclude) {
    var kw = clean(kwRaw);
    var town = clean(townRaw);
    var isName = looksLikeName(kwRaw, n);
    var order = style === 'all' ? ['classic', 'catchy', 'local', 'family', 'fun', 'classic', 'catchy'] : [style];
    var out = [];
    var seen = {};
    Object.keys(exclude || {}).forEach(function (k) { seen[k] = true; });
    var tries = 0;
    var funPool = shuffle(n.puns);
    while (out.length < PER_CLICK && tries < 400) {
      tries++;
      var s = order[out.length % order.length];
      var name = s === 'fun' ? funPool.pop() : MAKERS[s](n, kw, town, isName);
      if (!name) {
        if (s === 'fun' && !funPool.length) { funPool = shuffle(n.puns); seen = {}; }
        continue;
      }
      if (s !== 'fun' && !valid(name, n)) continue;
      var key = name.toLowerCase();
      if (seen[key]) continue;
      seen[key] = true;
      out.push({ name: name, style: s });
    }
    return out;
  }

  var CSS = [
    '.dbng{margin:28px 0 36px;padding:24px;border:1px solid #1b1a17;border-radius:14px;background:#fffdf9;color:#1b1a17;font-family:inherit;box-shadow:4px 4px 0 #c4552f}',
    '.dbng *{box-sizing:border-box}',
    '.dbng-kicker{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#c4552f;margin:0 0 6px}',
    '.dbng-title{font-family:Fraunces,"Fraunces Fallback",Georgia,serif;font-size:26px;line-height:1.2;font-weight:600;margin:0 0 16px}',
    '.dbng-fields{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:0 0 14px}',
    '.dbng-field{display:flex;flex-direction:column;gap:6px;font-size:14px;font-weight:600;margin:0}',
    '.dbng-field input{width:100%;font:inherit;font-weight:400;font-size:16px;padding:11px 12px;border:1px solid #b9b2a6;border-radius:8px;background:#fff;color:#1b1a17;margin:0}',
    '.dbng-field input:focus{outline:2px solid #c4552f;outline-offset:1px;border-color:#c4552f}',
    '.dbng-styles{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px;padding:0;border:0}',
    '.dbng-chip{font:inherit;font-size:14px;line-height:1;padding:9px 14px;border:1px solid #1b1a17;border-radius:999px;background:#fff;color:#1b1a17;cursor:pointer;margin:0}',
    '.dbng-chip[aria-pressed="true"]{background:#1b1a17;color:#fff}',
    '.dbng-go{font:inherit;font-size:16px;font-weight:700;padding:13px 22px;border:0;border-radius:8px;background:#c4552f;color:#fff;cursor:pointer;margin:0}',
    '.dbng-go:hover{background:#a8441f}',
    '.dbng ul.dbng-results{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:20px 0 0!important;padding:0!important;list-style:none!important}',
    '.dbng li.dbng-item{list-style:none!important;margin:0!important;'+'display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 12px 12px 14px;border:1px solid #e3ddd2;border-radius:10px;background:#f7f3ec;min-height:54px}',
    '.dbng-name{font-size:17px;font-weight:600;line-height:1.3;margin:0;word-break:break-word}',
    '.dbng-tag{display:block;font-size:11px;font-weight:500;letter-spacing:.06em;text-transform:uppercase;color:#7a7266;margin-top:3px}',
    '.dbng-copy{flex:0 0 auto;font:inherit;font-size:13px;font-weight:600;padding:7px 11px;border:1px solid #1b1a17;border-radius:6px;background:#fff;color:#1b1a17;cursor:pointer;margin:0}',
    '.dbng-copy.is-done{background:#1b1a17;color:#fff}',
    '.dbng-foot{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin:16px 0 0}',
    '.dbng-more{font:inherit;font-size:15px;font-weight:600;padding:10px 16px;border:1px solid #1b1a17;border-radius:8px;background:#fff;color:#1b1a17;cursor:pointer;margin:0}',
    '.dbng-check{font-size:14px;color:#1b1a17;text-decoration:underline;cursor:pointer;background:none;border:0;padding:0;font-family:inherit}',
    '.dbng-note{font-size:13px;line-height:1.5;color:#6b645a;margin:14px 0 0}',
    '@media (max-width:640px){.dbng{padding:18px;box-shadow:3px 3px 0 #c4552f}.dbng-title{font-size:22px}.dbng-fields,.dbng ul.dbng-results{grid-template-columns:1fr}.dbng-go{width:100%}}'
  ].join('');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function copyText(text, btn) {
    function done() {
      btn.textContent = 'Copied';
      btn.classList.add('is-done');
      setTimeout(function () { btn.textContent = 'Copy'; btn.classList.remove('is-done'); }, 1500);
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (e) { /* ignore */ }
      document.body.removeChild(ta);
      done();
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else {
      fallback();
    }
  }

  var TAGS = { classic: 'Classic', catchy: 'Catchy', local: 'Local', family: 'Family', fun: 'Fun' };

  function build(n) {
    var style = 'all';
    var shown = {};
    var root = el('div', 'dbng');
    root.setAttribute('role', 'region');
    root.setAttribute('aria-label', n.label + ' name generator');
    if (!document.getElementById('dbng-css')) {
      var st = document.createElement('style');
      st.id = 'dbng-css';
      st.textContent = CSS;
      document.head.appendChild(st);
    }

    root.appendChild(el('div', 'dbng-kicker', 'Free tool'));
    root.appendChild(el('div', 'dbng-title', n.label + ' name generator'));

    var form = document.createElement('form');
    form.setAttribute('novalidate', '');
    var fields = el('div', 'dbng-fields');
    var f1 = el('label', 'dbng-field');
    f1.appendChild(document.createTextNode('Keyword (optional)'));
    var kwIn = document.createElement('input');
    kwIn.type = 'text';
    kwIn.maxLength = 40;
    kwIn.placeholder = n.kwHint;
    kwIn.autocomplete = 'off';
    f1.appendChild(kwIn);
    var f2 = el('label', 'dbng-field');
    f2.appendChild(document.createTextNode('Town or area (optional)'));
    var townIn = document.createElement('input');
    townIn.type = 'text';
    townIn.maxLength = 40;
    townIn.placeholder = 'e.g. Austin, Bay Area';
    townIn.autocomplete = 'off';
    f2.appendChild(townIn);
    fields.appendChild(f1);
    fields.appendChild(f2);
    form.appendChild(fields);

    var chips = el('div', 'dbng-styles');
    chips.setAttribute('role', 'group');
    chips.setAttribute('aria-label', 'Name style');
    STYLES.forEach(function (s) {
      var b = el('button', 'dbng-chip', s[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed', s[0] === style ? 'true' : 'false');
      b.addEventListener('click', function () {
        style = s[0];
        Array.prototype.forEach.call(chips.children, function (c) { c.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        run(true);
      });
      chips.appendChild(b);
    });
    form.appendChild(chips);

    var go = el('button', 'dbng-go', 'Generate names');
    go.type = 'submit';
    form.appendChild(go);
    root.appendChild(form);

    var list = el('ul', 'dbng-results');
    list.setAttribute('aria-live', 'polite');
    root.appendChild(list);

    var foot = el('div', 'dbng-foot');
    var more = el('button', 'dbng-more', 'More ideas');
    more.type = 'button';
    foot.appendChild(more);
    var check = el('button', 'dbng-check', 'How to check a name is free');
    check.type = 'button';
    foot.appendChild(check);
    root.appendChild(foot);
    root.appendChild(el('p', 'dbng-note', 'These are ideas generated in your browser from word lists, not checked names. Nothing you type is sent or saved. Before you use a name, check that it is available.'));

    function run(reset) {
      if (reset) shown = {};
      var res = generate(n, kwIn.value, townIn.value, style, shown);
      if (res.length < 4) { shown = {}; res = generate(n, kwIn.value, townIn.value, style, {}); }
      list.innerHTML = '';
      res.forEach(function (r) {
        shown[r.name.toLowerCase()] = true;
        var li = el('li', 'dbng-item');
        var txt = el('div');
        txt.appendChild(el('div', 'dbng-name', r.name));
        txt.appendChild(el('span', 'dbng-tag', TAGS[r.style]));
        li.appendChild(txt);
        var c = el('button', 'dbng-copy', 'Copy');
        c.type = 'button';
        c.setAttribute('aria-label', 'Copy ' + r.name);
        c.addEventListener('click', function () { copyText(r.name, c); });
        li.appendChild(c);
        list.appendChild(li);
      });
    }

    form.addEventListener('submit', function (e) { e.preventDefault(); run(true); });
    more.addEventListener('click', function () { run(false); });
    check.addEventListener('click', function () {
      var hs = document.querySelectorAll('h2');
      for (var i = 0; i < hs.length; i++) {
        if (/^How to check/i.test(hs[i].textContent.trim())) {
          hs[i].scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
      }
    });

    run(true);
    return root;
  }

  function mount() {
    var slug = location.pathname.replace(/\/+$/, '').split('/').pop();
    var n = NICHES[slug];
    if (!n || document.querySelector('.dbng')) return;
    var body = document.getElementById('richtextfield') || document.querySelector('.w-richtext');
    if (!body) return;
    var widget = build(n);
    var hs = body.querySelectorAll('h2');
    var anchor = null;
    for (var i = 0; i < hs.length; i++) {
      if (/name generator/i.test(hs[i].textContent) && /^free/i.test(hs[i].textContent.trim())) { anchor = hs[i]; break; }
    }
    if (anchor) {
      var next = anchor.nextElementSibling;
      var after = next && next.tagName === 'P' ? next : anchor;
      after.parentNode.insertBefore(widget, after.nextSibling);
    } else if (hs.length) {
      hs[0].parentNode.insertBefore(widget, hs[0]);
    } else {
      body.appendChild(widget);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }

  // Exposed for testing only.
  window.__dbngGenerate = function (slug, kw, town, style) {
    return generate(NICHES[slug], kw, town, style || 'all', {});
  };
})();
