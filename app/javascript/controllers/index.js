import { Application } from "@hotwired/stimulus"
import GameController from "./game_controller"

const application = Application.start()
application.register("game", GameController)
