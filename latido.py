#Libraries
import numpy as np 
import matplotlib.pyplot as plt

#Time
BPM = 70 # Beats per minute
fs = 100 # Sampling frequency, in this case 100 samples per second
T = 60/BPM # How long is a beat in seconds

#This creates a list of time values from 0 to T, with a total of fs*T samples. 
t = np.arange(0, T, 1/fs) # Time vector for one beat
#arange gives a integer array from 0 to T with a step of 1/fs

#Gaussian function
def gauss(t, A, c, s):
    return A*np.exp((-(t - c) ** 2)/(2*s ** 2)) #fórmula for the Gaussian function
#es ña fórmula de una campana gaussiana

#Data for the Gaussian function
big = gauss(t, 1, 0.25*T, 0.07) # Big Gaussi9an --> t, altura, centro, ancho
small = gauss(t, 0.4, 0.55*T, 0.08) # Small Gaussian --> t, altura, centro, ancho

#the values
#superposition of the two Gaussians
beat = big + small
#show  the values
print("beginning:", beat[0], "middle:", beat[len(beat)//2], "final:", beat[-1]) # Show the first and last values of the beat

#Plotting
plt.plot(t, beat) # Plot the beat
#        x   y
plt.title("Heart Beat") # Title of the plot
plt.xlabel("Time (s)") # Label for the x-axis
plt.ylabel("Amplitude") # Label for the y-axis
plt.grid() # Show grid
plt.show() # Display the plot

# Continuous signal
t_long = np.arange(0, 10, 1/fs)      # 10 seconds
phase = t_long % T                   # where are we inside the current beat?

signal = gauss(phase, 1, 0.25*T, 0.07) + gauss(phase, 0.4, 0.55*T, 0.08)
noise = np.random.normal(0, 0.03, len(t_long))   # mean, amount, how many
noisy = signal + noise

#graphic
plt.figure()
plt.plot(t_long, noisy)
plt.xlabel("Time (s)")
plt.grid()
plt.show()