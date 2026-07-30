import {Modules} from "@medusajs/framework/utils"
import {CreateNotificationDTO, INotificationModuleService} from "@medusajs/framework/types"
import {createStep, StepResponse} from "@medusajs/framework/workflows-sdk"

export const sendNotificationStep = createStep(
    "send-notification",
    async (data: CreateNotificationDTO[], {container}) => {
        const notificationModuleService: INotificationModuleService = container.resolve(
            Modules.NOTIFICATION
        )

        const notification = await notificationModuleService.createNotifications(data)
        return new StepResponse(notification)
    }
)