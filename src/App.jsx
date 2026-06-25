import './App.css';
import Header from './components/Header';
import Nav from './components/Nav';
import Figure from './components/Figure';
import { useState } from 'react';

function App() {
  const [id, setId] = useState(1);
  const works = [
    { id: 1, title: 'work 1', url: 'images/img-1.jpg', desc: 'Work 1 description' },
    { id: 2, title: 'work 2', url: 'images/img-2.jpg', desc: 'Work 2 description' },
    { id: 3, title: 'work 3', url: 'images/img-3.jpg', desc: 'Work 3 description' },
    { id: 4, title: 'work 4', url: 'images/img-4.jpg', desc: 'Work 4 description' },
    { id: 5, title: 'work 5', url: 'images/img-5.jpg', desc: 'Work 5 description' },
    { id: 6, title: 'work 6', url: 'images/img-6.jpg', desc: 'Work 6 description' },
    { id: 7, title: 'work 7', url: 'images/img-7.jpg', desc: 'Work 7 description' },
    { id: 8, title: 'work 8', url: 'images/img-8.jpg', desc: 'Work 8 description' },
  ];

  const work = works.find((item) => item.id === id);

  return (
    <div className="main">
      <Header />
      <Nav data={works} currentId={id} onChangeMode={(id) => setId(id)} />

      <div className="btn-group">
        <button type="button" onClick={() => id > 1 && setId(id - 1)}>
          <img src="images/left.png" alt="이전 작품" />
        </button>

        {work && <Figure data={work} />}

        <button type="button" onClick={() => id < works.length && setId(id + 1)}>
          <img src="images/right.png" alt="다음 작품" />
        </button>
      </div>
    </div>
  );
}

export default App;
