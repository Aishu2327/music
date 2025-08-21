cmake_minimum_required(VERSION 3.10)
project(MusicPlayer VERSION 1.0)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED True)

# Set up vcpkg toolchain file for VS Code
if(EXISTS "${CMAKE_SOURCE_DIR}/vcpkg/scripts/buildsystems/vcpkg.cmake")
    set(CMAKE_TOOLCHAIN_FILE "${CMAKE_SOURCE_DIR}/vcpkg/scripts/buildsystems/vcpkg.cmake" CACHE STRING "")
endif()

# Find the Crow headers
include_directories(Crow)

# Find Boost and nlohmann/json
find_package(Boost REQUIRED COMPONENTS system thread)
find_package(nlohmann_json REQUIRED)

# Add your executable
add_executable(MusicPlayer src/MusicPlayer.cpp)

# Link to the required libraries
target_link_libraries(MusicPlayer PRIVATE Boost::system Boost::thread nlohmann_json::nlohmann_json)