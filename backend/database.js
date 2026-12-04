import { DatabaseSync } from 'node:sqlite';
import { mkdirSync, existsSync, readFileSync, writeFileSync, copyFileSync } from 'node:fs';
import { randomBytes } from 'node:crypto';
import path from 'node:path';
import bcrypt from 'bcryptjs';

export const dataDir = process.env.BARIPLUS_DATA_DIR || path.resolve('backend/data');
export const uploadDir = path.join(dataDir, 'uploads');
mkdirSync(uploadDir, { recursive: true });
export const db = new DatabaseSync(path.join(dataDir, 'bariplus.db'));
db.exec('PRAGMA foreign_keys = ON; PRAGMA journal_mode = WAL');
const secretFile = path.join(dataDir, 'jwt.secret');
if (!existsSync(secretFile)) writeFileSync(secretFile, randomBytes(48).toString('hex'), { mode: 0o600 });
export const jwtSecret = readFileSync(secretFile, 'utf8');

db.exec(`
CREATE TABLE IF NOT EXISTS users (
 user_id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
 password_hash TEXT NOT NULL, phone TEXT, role TEXT NOT NULL CHECK(role IN ('Admin','Agent')),
 status TEXT NOT NULL DEFAULT 'Active' CHECK(status IN ('Active','Inactive')),
 photo_path TEXT, session_version INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS listings (
 listing_id INTEGER PRIMARY KEY, created_by INTEGER NOT NULL REFERENCES users(user_id),
 assigned_agent_id INTEGER REFERENCES users(user_id), title TEXT NOT NULL, description TEXT NOT NULL,
 category TEXT NOT NULL CHECK(category IN ('Apartment','House','Villa','Land','Commercial Space','Office')),
 listing_type TEXT NOT NULL CHECK(listing_type IN ('Sale','Rent')),
 price REAL NOT NULL CHECK(price >= 0), address TEXT NOT NULL, city TEXT NOT NULL, region TEXT,
 country TEXT NOT NULL DEFAULT 'Bangladesh', area_sqft REAL CHECK(area_sqft >= 0),
 bedrooms INTEGER CHECK(bedrooms >= 0), bathrooms INTEGER CHECK(bathrooms >= 0),
 rooms INTEGER CHECK(rooms >= 0), floor INTEGER CHECK(floor >= 0),
 total_floors INTEGER CHECK(total_floors >= 0), parking INTEGER CHECK(parking >= 0),
 furnished INTEGER CHECK(furnished IN (0,1)), status TEXT NOT NULL DEFAULT 'Hidden' CHECK(status IN ('Active','Hidden')),
 is_featured INTEGER NOT NULL DEFAULT 0 CHECK(is_featured IN (0,1)),
 created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
 deleted_at TEXT, CHECK(is_featured = 0 OR (status = 'Active' AND deleted_at IS NULL))
);
CREATE UNIQUE INDEX IF NOT EXISTS one_featured_listing ON listings(is_featured) WHERE is_featured = 1;
CREATE INDEX IF NOT EXISTS listings_public ON listings(status, deleted_at, category, city, price);
CREATE INDEX IF NOT EXISTS listings_agent ON listings(assigned_agent_id, deleted_at);
CREATE TABLE IF NOT EXISTS listing_images (
 image_id INTEGER PRIMARY KEY, listing_id INTEGER NOT NULL REFERENCES listings(listing_id) ON DELETE CASCADE,
 image_path TEXT NOT NULL, is_cover INTEGER NOT NULL DEFAULT 0 CHECK(is_cover IN (0,1)),
 display_order INTEGER NOT NULL DEFAULT 0
);
CREATE UNIQUE INDEX IF NOT EXISTS one_cover_image ON listing_images(listing_id) WHERE is_cover = 1;
CREATE TABLE IF NOT EXISTS messages (
 message_id INTEGER PRIMARY KEY, sender_id INTEGER NOT NULL REFERENCES users(user_id),
 recipient_id INTEGER NOT NULL REFERENCES users(user_id), reply_to_id INTEGER REFERENCES messages(message_id),
 subject TEXT NOT NULL, body TEXT NOT NULL, sent_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, read_at TEXT
);
CREATE INDEX IF NOT EXISTS messages_inbox ON messages(recipient_id, sent_at);
CREATE TABLE IF NOT EXISTS enquiries (
 enquiry_id INTEGER PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, subject TEXT NOT NULL,
 message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'New' CHECK(status IN ('New','Read','Replied')),
 submitted_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP, read_at TEXT, reply TEXT,
 replied_by INTEGER REFERENCES users(user_id), replied_at TEXT
);
CREATE TABLE IF NOT EXISTS site_content (
 content_id INTEGER PRIMARY KEY, section TEXT NOT NULL CHECK(section IN ('About Us','Services','Contact')),
 title TEXT NOT NULL, body TEXT NOT NULL, image_path TEXT, display_order INTEGER NOT NULL DEFAULT 0,
 status TEXT NOT NULL DEFAULT 'Active' CHECK(status IN ('Active','Hidden')),
 updated_by INTEGER NOT NULL REFERENCES users(user_id)
);
CREATE TABLE IF NOT EXISTS tasks (
 task_id INTEGER PRIMARY KEY, created_by INTEGER NOT NULL REFERENCES users(user_id),
 title TEXT NOT NULL, description TEXT NOT NULL DEFAULT '', priority TEXT NOT NULL DEFAULT 'Medium' CHECK(priority IN ('Low','Medium','High')),
 status TEXT NOT NULL DEFAULT 'Pending' CHECK(status IN ('Pending','Completed')), due_date TEXT
);
`);
const schemaVersion=db.prepare('PRAGMA user_version').get().user_version;

if (db.prepare('SELECT count(*) AS n FROM users').get().n === 0) {
 const add = db.prepare('INSERT INTO users(name,email,password_hash,role) VALUES (?,?,?,?)');
 const admin = add.run('Demo Admin','admin@bariplus.local',bcrypt.hashSync('Admin@12345',12),'Admin').lastInsertRowid;
 add.run('Demo Agent','agent@bariplus.local',bcrypt.hashSync('Agent@12345',12),'Agent');
 const content = db.prepare('INSERT INTO site_content(section,title,body,updated_by) VALUES (?,?,?,?)');
 content.run('About Us','About BariPlus','Find your place with trusted local guidance.',admin);
 content.run('Services','Our Services','Property discovery, listing support and agent assistance.',admin);
 content.run('Contact','Contact Us','Email: hello@bariplus.local',admin);
}
db.prepare("UPDATE site_content SET title=?,body=? WHERE section='About Us' AND title='About BariPlus' AND body='Find your place with trusted local guidance.'").run('Local insight. Better possibilities.','BariPlus brings together distinctive homes, commercial spaces and land opportunities across Bangladesh. We make property discovery clear, approachable and personal, connecting visitors with local agents who know the neighborhoods they serve.');
db.prepare("UPDATE site_content SET title=?,body=? WHERE section='Services' AND title='Our Services' AND body='Property discovery, listing support and agent assistance.'").run('Guidance at every step','Explore carefully presented listings, compare the details that matter, and connect directly with a local agent. For property owners, our agents can create, manage and showcase listings with clear descriptions and photography.');
db.prepare("UPDATE site_content SET title=?,body=? WHERE section='Contact' AND title='Contact Us' AND body='Email: hello@bariplus.local'").run('Let’s talk property','Questions about a listing or need guidance with your search? Send an enquiry below and our team will record a response in the administration panel. Demo contact: hello@bariplus.local.');
// ================= IDEMPOTENT DEMO CONTENT =================
const demoListings = [
 { title:'Lakeview Apartment', description:'Bright family apartment with generous living space, natural light, and convenient city access.', category:'Apartment', type:'Sale', price:12500000, address:'Road 11, Gulshan', city:'Dhaka', region:'Gulshan', area:1800, bedrooms:3, bathrooms:3, image:'demo-apartment.jpg' },
 { title:'Garden House', description:'A comfortable independent home with a private garden and flexible family rooms.', category:'House', type:'Sale', price:18500000, address:'Avenue 4, Uttara', city:'Dhaka', region:'Uttara', area:2400, bedrooms:4, bathrooms:3, image:'demo-house.jpg' },
 { title:'City Office Suite', description:'Well-located office space suitable for a growing team.', category:'Office', type:'Rent', price:85000, address:'Commercial Road, Agrabad', city:'Chattogram', region:'Agrabad', area:1100, bedrooms:null, bathrooms:2, image:'demo-office.jpg' },
 { title:'Gulshan Commercial Atrium', description:'Contemporary street-facing commercial space with a flexible ground-floor layout and excellent visibility.', category:'Commercial Space', type:'Rent', price:180000, address:'Gulshan Avenue', city:'Dhaka', region:'Gulshan', area:1600, bedrooms:null, bathrooms:2, image:'demo-commercial.jpg' },
 { title:'Savar Greenfield Plot', description:'A level residential plot in a growing neighborhood, with road access and a peaceful outlook.', category:'Land', type:'Sale', price:7200000, address:'Hemayetpur Road, Savar', city:'Savar', region:'Dhaka', area:3600, bedrooms:null, bathrooms:null, image:'demo-land.jpg' }
];
const demoAdmin=db.prepare("SELECT user_id FROM users WHERE role='Admin' ORDER BY user_id LIMIT 1").get();
const demoAgent=db.prepare("SELECT user_id FROM users WHERE role='Agent' AND status='Active' ORDER BY user_id LIMIT 1").get();
if(schemaVersion<2 && demoAdmin && demoAgent){
 const find=db.prepare('SELECT listing_id FROM listings WHERE title=? AND created_by=? ORDER BY listing_id LIMIT 1');
 const add=db.prepare("INSERT INTO listings(created_by,assigned_agent_id,title,description,category,listing_type,price,address,city,region,country,area_sqft,bedrooms,bathrooms,status) VALUES (?,?,?,?,?,?,?,?,?,?,'Bangladesh',?,?,?,'Active')");
 const imageCount=db.prepare('SELECT count(*) AS n FROM listing_images WHERE listing_id=?');
 const addImage=db.prepare('INSERT INTO listing_images(listing_id,image_path,is_cover,display_order) VALUES (?,?,1,0)');
 for(const demo of demoListings){
  const existing=find.get(demo.title,demoAdmin.user_id);
  const id=existing?.listing_id??add.run(demoAdmin.user_id,demoAgent.user_id,demo.title,demo.description,demo.category,demo.type,demo.price,demo.address,demo.city,demo.region,demo.area,demo.bedrooms,demo.bathrooms).lastInsertRowid;
  const source=path.resolve('frontend/assets',demo.image), destination=path.join(uploadDir,demo.image);
  if(!existsSync(destination))copyFileSync(source,destination);
  if(imageCount.get(id).n===0)addImage.run(id,demo.image);
 }
 if(db.prepare('SELECT count(*) AS n FROM listings WHERE is_featured=1').get().n===0){
  const featured=find.get(demoListings[0].title,demoAdmin.user_id);
  db.prepare("UPDATE listings SET is_featured=1 WHERE listing_id=? AND status='Active' AND deleted_at IS NULL").run(featured.listing_id);
 }
}
if(schemaVersion<3 && demoAdmin){
 const replace=db.prepare('UPDATE listing_images SET image_path=? WHERE image_path=? AND listing_id IN (SELECT listing_id FROM listings WHERE title=? AND created_by=?)');
 for(const demo of demoListings){
  const destination=path.join(uploadDir,demo.image);
  if(!existsSync(destination))copyFileSync(path.resolve('frontend/assets',demo.image),destination);
  replace.run(demo.image,demo.image.replace('.jpg','.svg'),demo.title,demoAdmin.user_id);
 }
}
db.exec('PRAGMA user_version = 3');
