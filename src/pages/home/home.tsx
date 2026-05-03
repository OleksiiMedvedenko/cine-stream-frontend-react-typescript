import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";
import KeyboardArrowLeftIcon from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import {
  Box,
  Button,
  Card,
  CardMedia,
  Container,
  Grid,
  IconButton,
  Typography,
  useTheme,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

const newReleases = [
  {
    title: "New Movie 1",
    image:
      "https://www.vintagemovieposters.co.uk/wp-content/uploads/2023/03/IMG_1887-scaled.jpeg",
    description: "Description for New Movie 1",
  },
  {
    title: "New Movie 2",
    image:
      "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/movie-poster-template-design-21a1c803fe4ff4b858de24f5c91ec57f_screen.jpg?ts=1636996180",
    description: "Description for New Movie 2",
  },
  {
    title: "New Movie 3",
    image: "https://i.ebayimg.com/images/g/FKsAAOSw8DZgGo2i/s-l1200.jpg",
    description: "Description for New Movie 3",
  },
  {
    title: "New Movie 4",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHXavbXWBwKiWnW1bThL66W4aXNq9X73oi4Q&s",
    description: "Description for New Movie 4",
  },
  {
    title: "New Movie 5",
    image: "https://pbs.twimg.com/media/FvO3VNOX0AIVLVX.jpg:large",
    description: "Description for New Movie 5",
  },
];

const movies = [
  {
    title: "Movie 1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ52R16bt8ZCONuDJw2BP9tPAnTkVYppN_SPA&s",
    description: "Description for Movie 1",
  },
  {
    title: "Movie 2",
    image: "https://i.ebayimg.com/images/g/Tk0AAOSw6xxevNQv/s-l1200.jpg",
    description: "Description for Movie 2",
  },
  {
    title: "Movie 3",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZK8CJ9oql56GliDDhLZS5g-Nz9emv3GqrXw&s",
    description: "Description for Movie 3",
  },
];

const series = [
  {
    title: "Series 1",
    image:
      "https://m.media-amazon.com/images/M/MV5BYzM5ZWMxOGEtZjEyMC00YjQ0LThiYjEtZjVkZGEzN2NlOGEwXkEyXkFqcGc@._V1_.jpg",
    description: "Description for Series 1",
  },
  {
    title: "Series 2",
    image:
      "https://upload.wikimedia.org/wikipedia/en/8/86/Cherry_2021_poster.jpg",
    description: "Description for Series 2",
  },
  {
    title: "Series 3",
    image: "https://i.ebayimg.com/images/g/6bIAAOSwz91i1CbI/s-l400.jpg",
    description: "Description for Series 3",
  },
];

const cartoons = [
  {
    title: "Cartoon 1",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT69S32Y94bEr76F5jInKtCRUwdOojuMr-Jpw&s",
    description: "Description for Cartoon 1",
  },
  {
    title: "Cartoon 2",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTchh6O2cYk9GiJ1RuWzhnb0UCxFSMztgmvZQ&s",
    description: "Description for Cartoon 2",
  },
  {
    title: "Cartoon 3",
    image:
      "https://thewaltdisneycompany.com/app/uploads/2022/01/BW_Poster-C_OneSheet_Master_v11.0_Alt1_mech2-414x614.jpg",
    description: "Description for Cartoon 3",
  },
];

const topMovies = [
  {
    title: "Best Movie 1",
    poster:
      "https://creativereview.imgix.net/content/uploads/2023/12/Oppenheimer.jpg?auto=compress,format&q=60&w=1263&h=2000",
    rating: 4.8,
    moviesWatched: 150,
    newReleases: 5,
  },
  {
    title: "Best Movie 2",
    poster:
      "https://insessionfilm.com/wp-content/uploads/2022/09/Screen-Shot-2022-09-26-at-7.13.09-AM.png",
    rating: 4.5,
    moviesWatched: 120,
    newReleases: 3,
  },
  {
    title: "Best Movie 3",
    poster:
      "https://cdn11.bigcommerce.com/s-ydriczk/images/stencil/1500x1500/products/89058/93685/Joker-2019-Final-Style-steps-Poster-buy-original-movie-posters-at-starstills__62518.1669120603.jpg?c=2",
    rating: 4.7,
    moviesWatched: 90,
    newReleases: 7,
  },
];
// Example trivia data
const trivia = [
  "Did you know? The longest movie ever made is 'The Cure for Insomnia' at 87 hours long.",
  "Did you know? The first feature-length animated film was 'Snow White and the Seven Dwarfs' in 1937.",
  "Did you know? The highest-grossing film of all time is 'Avatar', released in 2009.",
  "Did you know? The most Oscar-winning movie is 'Titanic', with 11 Academy Awards.",
];

const Home = () => {
  const { t } = useTranslation();
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const theme = useTheme();

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Animation states
  const [scale, setScale] = useState(1);
  const [opacity, setOpacity] = useState(1);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setScale((prevScale) => (prevScale === 1 ? 1.1 : 1));
      setOpacity((prevOpacity) => (prevOpacity === 1 ? 0.8 : 1));
      setRotation((prevRotation) => (prevRotation === 0 ? 5 : 0));
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  const [currentIndex, setCurrentIndex] = useState(0);
  const currentMovie = topMovies[currentIndex];

  const handleNextMovie = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === topMovies.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <Container sx={{ marginTop: 4, color: theme.palette.text.primary }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        style={{
          transform: `scale(${scale}) rotate(${rotation}deg)`,
          opacity: opacity,
          transition: "transform 0.5s ease, opacity 0.5s ease",
          color: "#FFD700",
        }}
      >
        {t("welcome")}
      </Typography>

      <Box
        sx={{
          position: "relative",
          height: 400,
          overflow: "hidden",
          borderRadius: 2,
        }}
      >
        <Box
          component="img"
          src={currentMovie.poster}
          alt={currentMovie.title}
          sx={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.3s ease",
            "&:hover": {
              transform: "scale(1.1)",
            },
          }}
        />

        <Box
          sx={{
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            height: "100%",
            color: "white",
            padding: 2,
          }}
        >
          <Typography variant="h2" align="center" gutterBottom>
            {currentMovie.title}
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={handleNextMovie}
            sx={{
              opacity: 0.5,
              backgroundColor: "black",
              color: "white",
              marginTop: 12,
              display: "flex",
              alignItems: "center",
              gap: 1,
              "&:hover": {
                opacity: 0.7,
              },
            }}
          >
            {t("exploreMore")}
            <ArrowForwardIosIcon sx={{ fontSize: 20 }} />
          </Button>
        </Box>

        <Box
          sx={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            backgroundColor: "rgba(0, 0, 0, 0.7)",
            color: "white",
            padding: 2,
            display: "flex",
            justifyContent: "space-around",
          }}
        >
          <Box>
            <Typography variant="h6">
              {t("viewCount")}: {currentMovie.moviesWatched}
            </Typography>
          </Box>
          <Box>
            <Typography variant="h6">
              {t("rating")}: {currentMovie.rating}
            </Typography>
          </Box>
          <Box>
            <Typography variant="h6">
              {t("newReleasesThisMonth")}: {currentMovie.newReleases}
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* New Releases Section */}
      <Typography
        variant="h5"
        gutterBottom
        sx={{ color: theme.palette.text.primary }}
      >
        {t("newReleases")}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center" }}>
        <IconButton onClick={() => scroll("left")} sx={{ zIndex: 1 }}>
          <KeyboardArrowLeftIcon fontSize="large" />
        </IconButton>
        <Box
          ref={scrollRef}
          sx={{
            display: "flex",
            overflowX: "auto",
            scrollBehavior: "smooth",
            "&::-webkit-scrollbar": { display: "none" },
            padding: 2,
            flex: 1,
          }}
        >
          {newReleases.map((release, index) => (
            <Box key={index} sx={{ minWidth: 300, marginRight: 2 }}>
              <Card
                sx={{
                  position: "relative",
                  overflow: "hidden",
                  "&:hover": {
                    transform: "scale(1.05)",
                    transition: "transform 0.5s ease",
                  },
                }}
              >
                <CardMedia
                  component="img"
                  height="450"
                  image={release.image}
                  alt={release.title}
                />
                <Box
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    background: "rgba(0, 0, 0, 0.7)",
                    color: "white",
                    padding: 1,
                  }}
                >
                  <Typography variant="h6">{release.title}</Typography>
                  <Typography variant="body2">{release.description}</Typography>
                  <Button
                    variant="contained"
                    color="primary"
                    fullWidth
                    sx={{ marginTop: 1 }}
                  >
                    {t("watchNow")}
                  </Button>
                </Box>
              </Card>
            </Box>
          ))}
        </Box>
        <IconButton onClick={() => scroll("right")} sx={{ zIndex: 1 }}>
          <KeyboardArrowRightIcon fontSize="large" />
        </IconButton>
      </Box>

      {/* Movies, Series, Cartoons Sections */}
      {[
        { title: t("movies"), data: movies },
        { title: t("serials"), data: series },
        { title: t("cartoons"), data: cartoons },
      ].map((section, index) => (
        <React.Fragment key={index}>
          <Typography
            variant="h5"
            gutterBottom
            sx={{ marginTop: 4, color: theme.palette.text.primary }}
          >
            {section.title}
          </Typography>
          <Grid container spacing={2}>
            {section.data.map((item, itemIndex) => (
              <Grid item xs={12} sm={6} md={4} key={itemIndex}>
                <Card
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    "&:hover": {
                      transform: "scale(1.05)",
                      transition: "transform 0.5s ease",
                    },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="450"
                    image={item.image}
                    alt={item.title}
                  />
                  <Box
                    sx={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      background: "rgba(0, 0, 0, 0.7)",
                      color: "white",
                      padding: 1,
                    }}
                  >
                    <Typography variant="h6">{item.title}</Typography>
                    <Typography variant="body2">{item.description}</Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      sx={{ marginTop: 1 }}
                    >
                      {t("watchNow")}
                    </Button>
                  </Box>
                </Card>
              </Grid>
            ))}
          </Grid>
        </React.Fragment>
      ))}

      {/* Trivia Section */}
      <Typography
        variant="h5"
        gutterBottom
        sx={{ marginTop: 4, color: theme.palette.text.primary }}
      >
        {t("funFacts")}
      </Typography>
      <Box
        sx={{
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          borderRadius: 2,
          padding: 2,
          marginBottom: 4,
        }}
      >
        {trivia.map((fact, index) => (
          <Typography variant="body1" key={index} sx={{ marginBottom: 1 }}>
            <span role="img" aria-label="light bulb">
              💡
            </span>{" "}
            {fact} {/* Added emoji for fun */}
          </Typography>
        ))}
      </Box>
    </Container>
  );
};

export default Home;
