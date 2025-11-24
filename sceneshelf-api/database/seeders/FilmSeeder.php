<?php

namespace Database\Seeders;

use App\Models\Film;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class FilmSeeder extends Seeder
{
    public function run(): void
    {
        // Disable foreign key constraint
        \DB::statement('SET FOREIGN_KEY_CHECKS=0;');
        
        Film::truncate();
        
        // Re-enable foreign key constraint
        \DB::statement('SET FOREIGN_KEY_CHECKS=1;');

        $data = [
    [
        'title'      => 'Inception',
        'slug'       => Str::slug('Inception'),
        'synopsis'   => 'A thief who steals corporate secrets through dream-sharing tech.',
        'genre'      => 'Sci-Fi',
        'year'       => 2010,
        'rating'     => 8.8,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/xlaY2zyzMfkhk0HSC5VUwzoZPU1.jpg',
    ],
    [
        'title'      => 'The Matrix',
        'slug'       => Str::slug('The Matrix'),
        'synopsis'   => 'A hacker discovers the world is a simulation.',
        'genre'      => 'Sci-Fi',
        'year'       => 1999,
        'rating'     => 8.7,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/p96dm7sCMn4VYAStA6siNz30G1r.jpg',
    ],
    [
        'title'      => 'Superman',
        'slug'       => Str::slug('Superman'),
        'synopsis'   => 'A young Clark Kent struggles to reconcile his Kryptonian heritage with life on Earth as a new threat emerges.',
        'genre'      => 'Superhero',
        'year'       => 2025,
        'rating'     => 7.4,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/wPLysNDLffQLOVebZQCbXJEv6E6.jpg',
    ],
    [
        'title'      => 'Dune: Part Two',
        'slug'       => Str::slug('Dune: Part Two'),
        'synopsis'   => 'Paul Atreides unites with Chani and the Fremen to exact revenge on those who destroyed his family and claim his destiny.',
        'genre'      => 'Epic Sci-Fi',
        'year'       => 2024,
        'rating'     => 8.0,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    ],
    [
        'title'      => 'Jurassic World: Dominion',
        'slug'       => Str::slug('Jurassic World Dominion'),
        'synopsis'   => 'Humans and dinosaurs must learn to coexist as a conspiracy around engineered creatures unfolds.',
        'genre'      => 'Adventure',
        'year'       => 2022,
        'rating'     => 5.6,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/jbAvCACjLf1ZG0unB2tdmx5HAf1.jpg',
    ],
    [
        'title'      => 'Spider-Man: Across the Spider-Verse',
        'slug'       => Str::slug('Spider-Man: Across the Spider-Verse'),
        'synopsis'   => 'Miles Morales journeys across multiple universes and encounters alternate Spider-heroes in a sprawling animated adventure.',
        'genre'      => 'Animation',
        'year'       => 2023,
        'rating'     => 8.5,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    ],
    [
        'title'      => 'Oppenheimer',
        'slug'       => Str::slug('Oppenheimer'),
        'synopsis'   => 'A biographical drama examining J. Robert Oppenheimer and the moral turmoil surrounding the creation of the atomic bomb.',
        'genre'      => 'Historical Drama',
        'year'       => 2023,
        'rating'     => 7.9,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    ],
    [
        'title'      => 'Everything Everywhere All at Once',
        'slug'       => Str::slug('Everything Everywhere All at Once'),
        'synopsis'   => 'An unlikely hero navigates wild multiverse chaos to save her family and discover unexpected purpose.',
        'genre'      => 'Comedy-Drama',
        'year'       => 2022,
        'rating'     => 8.1,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/u68AjlvlutfEIcpmbYpKcdi09ut.jpg',
    ],
    [
        'title'      => 'Top Gun: Maverick',
        'slug'       => Str::slug('Top Gun: Maverick'),
        'synopsis'   => 'A veteran pilot returns to train the next generation of aviators while confronting his past.',
        'genre'      => 'Action',
        'year'       => 2022,
        'rating'     => 8.3,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
    ],
    [
        'title'      => 'The Batman',
        'slug'       => Str::slug('The Batman'),
        'synopsis'   => 'In his second year, Batman uncovers deep corruption in Gotham while hunting a serial killer.',
        'genre'      => 'Thriller',
        'year'       => 2022,
        'rating'     => 7.9,
        'poster_url' => 'https://www.themoviedb.org/t/p/w1280/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    ],
];


        Film::insert($data);
    }
}
