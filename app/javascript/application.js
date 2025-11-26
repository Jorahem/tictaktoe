// Stimulus Setup
import { Application } from "@hotwired/stimulus"
import GameController from "./controllers/game_controller.js"

window.Stimulus = Application.start()
Stimulus.register("game", GameController)
