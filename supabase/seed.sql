-- Sample Dictionary Entries
INSERT INTO public.dictionary_entries (english, korean, romanization, part_of_speech, example_sentence_en, example_sentence_ko, category, difficulty_level) VALUES
('hello', '안녕하세요', 'annyeonghaseyo', 'phrase', 'Hello, nice to meet you.', '안녕하세요, 만나서 반갑습니다.', 'greetings', 'beginner'),
('thank you', '감사합니다', 'gamsahamnida', 'phrase', 'Thank you for your help.', '도움 주셔서 감사합니다.', 'greetings', 'beginner'),
('professor', '교수님', 'gyosunim', 'noun', 'The professor is very kind.', '교수님은 매우 친절하십니다.', 'campus', 'beginner'),
('classroom', '강의실', 'gang-uisil', 'noun', 'The classroom is on the second floor.', '강의실은 2층에 있습니다.', 'campus', 'beginner'),
('library', '도서관', 'doseogwan', 'noun', 'I study in the library.', '저는 도서관에서 공부합니다.', 'campus', 'beginner'),
('dormitory', '기숙사', 'gisuksa', 'noun', 'I live in the dormitory.', '저는 기숙사에 살아요.', 'campus', 'beginner'),
('cafeteria', '식당', 'sikdang', 'noun', 'The cafeteria food is delicious.', '식당 음식이 맛있어요.', 'campus', 'beginner'),
('book', '책', 'chaek', 'noun', 'I need to buy a book.', '책을 사야 해요.', 'general', 'beginner'),
('student', '학생', 'haksaeng', 'noun', 'I am an international student.', '저는 외국인 학생입니다.', 'campus', 'beginner'),
('friend', '친구', 'chingu', 'noun', 'My friend is Korean.', '제 친구는 한국 사람입니다.', 'general', 'beginner');

-- Sample Phrasebook Entries
INSERT INTO public.phrasebook_entries (category, english, korean, romanization) VALUES
-- Campus
('campus', 'Excuse me, where is the lecture hall?', '저기요, 강의실이 어디예요?', 'jeogiyo, gang-uisiri eodiyeyo?'),
('campus', 'May I ask a question?', '질문해도 될까요?', 'jilmunhaedo doelkkayo?'),
('campus', 'I don''t understand. Could you explain again?', '이해가 안 돼요. 다시 설명해 주실 수 있나요?', 'ihaega an dwaeyo. dasi seolmyeonghae jusil su innayo?'),
('campus', 'When is the assignment due?', '과제 마감일이 언제예요?', 'gwaje magamili eonjeyeyo?'),
('campus', 'Could I get an extension on the deadline?', '마감일을 연장할 수 있을까요?', 'magamireul yeonjanghul su isseulkkayo?'),

-- Dormitory
('dormitory', 'I have a problem with my room.', '방에 문제가 있어요.', 'bange munjega isseoyo.'),
('dormitory', 'The heater is not working.', '히터가 작동하지 않아요.', 'hiteoga jakdonghaji anayo.'),
('dormitory', 'Where can I do laundry?', '어디서 빨래할 수 있어요?', 'eodiseo ppallaehal su isseoyo?'),
('dormitory', 'What time is curfew?', '통금 시간이 몇 시예요?', 'tonggeum sigani myeot siyeyo?'),

-- Immigration
('immigration', 'I need to extend my visa.', '비자를 연장해야 해요.', 'bijareul yeonjanghaeya haeyo.'),
('immigration', 'Where is the immigration office?', '출입국 관리사무소가 어디예요?', 'churipguk gwallisamu soga eodiyeyo?'),
('immigration', 'What documents do I need?', '어떤 서류가 필요해요?', 'eotteon seoryuga piryohaeyo?'),
('immigration', 'My visa expires next month.', '제 비자가 다음 달에 만료돼요.', 'je bijaga daeum dare mallyodwaeyo.'),

-- Bank
('bank', 'I want to open a bank account.', '은행 계좌를 개설하고 싶어요.', 'eunhaeng gyejwareul gaesulhago sipeoyo.'),
('bank', 'I need to withdraw money.', '돈을 인출해야 해요.', 'doneul inchulhaeya haeyo.'),
('bank', 'Where is the ATM?', 'ATM이 어디예요?', 'ATMi eodiyeyo?'),
('bank', 'Can I transfer money internationally?', '해외 송금할 수 있나요?', 'haeoe songgeumal su innayo?'),

-- Transport
('transport', 'How do I get to the airport?', '공항에 어떻게 가요?', 'gonghange eotteoke gayo?'),
('transport', 'How much is the bus fare?', '버스 요금이 얼마예요?', 'beoseu yogeumi eolmayeyo?'),
('transport', 'Where is the subway station?', '지하철역이 어디예요?', 'jihacheol yeogi eodiyeyo?'),
('transport', 'Does this bus go to Gangnam?', '이 버스가 강남으로 가요?', 'i beoseuga gangnameuro gayo?'),

-- Hospital
('hospital', 'I don''t feel well.', '몸이 안 좋아요.', 'momi an joayo.'),
('hospital', 'I have a headache.', '머리가 아파요.', 'meoriga apayo.'),
('hospital', 'Where is the pharmacy?', '약국이 어디예요?', 'yakgugi eodiyeyo?'),
('hospital', 'I need to see a doctor.', '의사 선생님을 만나야 해요.', 'uisa seonsaengnimeul mannaya haeyo.'),
('hospital', 'Do you have medicine for a cold?', '감기약 있어요?', 'gamgiyak isseoyo?');

-- Sample Grammar Lessons
INSERT INTO public.grammar_lessons (title, description, content, level, order_index) VALUES
('Basic Sentence Structure', 'Learn the fundamental word order in Korean sentences', 
'Korean sentence structure typically follows Subject-Object-Verb (SOV) order, different from English''s SVO order.

## Basic Pattern:
**Subject + Object + Verb**

### Examples:
- 저는 한국어를 공부해요. (I study Korean)
  - 저는 (I) + 한국어를 (Korean) + 공부해요 (study)
  
- 학생이 책을 읽어요. (The student reads a book)
  - 학생이 (student) + 책을 (book) + 읽어요 (reads)

### Practice:
Try forming your own sentences with this pattern!', 
'beginner', 1),

('Subject Particles: 은/는 vs 이/가', 'Understanding when to use 은/는 and 이/가', 
'Korean uses particles to mark the subject of a sentence. The choice depends on whether the word ends in a consonant or vowel.

## 은/는 (Topic Marker)
- Use 은 after consonant: 학생은 (as for the student)
- Use 는 after vowel: 저는 (as for me)

## 이/가 (Subject Marker)
- Use 이 after consonant: 학생이 (the student)
- Use 가 after vowel: 제가 (I)

### When to use which:
- **은/는**: Emphasizes the topic or contrast
- **이/가**: Emphasizes the subject or introduces new information

### Examples:
- 저는 학생이에요. (I am a student - emphasis on "I")
- 날씨가 좋아요. (The weather is nice - new information)', 
'beginner', 2);
