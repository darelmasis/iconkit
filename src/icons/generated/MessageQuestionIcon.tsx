import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MessageQuestionIconLight as MessageQuestionIconLightClassic, MessageQuestionIconRegular as MessageQuestionIconRegularClassic, MessageQuestionIconSolid as MessageQuestionIconSolidClassic, MessageQuestionIconThin as MessageQuestionIconThinClassic } from "../static/classic/m.js";
import { MessageQuestionIconDefault as MessageQuestionIconDefaultDuotone, MessageQuestionIconLight as MessageQuestionIconLightDuotone, MessageQuestionIconRegular as MessageQuestionIconRegularDuotone, MessageQuestionIconThin as MessageQuestionIconThinDuotone } from "../static/duotone/m.js";
import { MessageQuestionIconLight as MessageQuestionIconLightSharp, MessageQuestionIconRegular as MessageQuestionIconRegularSharp, MessageQuestionIconSolid as MessageQuestionIconSolidSharp, MessageQuestionIconThin as MessageQuestionIconThinSharp } from "../static/sharp/m.js";
import { MessageQuestionIconLight as MessageQuestionIconLightSharpDuotone, MessageQuestionIconRegular as MessageQuestionIconRegularSharpDuotone, MessageQuestionIconSolid as MessageQuestionIconSolidSharpDuotone, MessageQuestionIconThin as MessageQuestionIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MessageQuestionIconLightClassic,
    "regular": MessageQuestionIconRegularClassic,
    "solid": MessageQuestionIconSolidClassic,
    "thin": MessageQuestionIconThinClassic,
  },
  "duotone": {
    "default": MessageQuestionIconDefaultDuotone,
    "light": MessageQuestionIconLightDuotone,
    "regular": MessageQuestionIconRegularDuotone,
    "thin": MessageQuestionIconThinDuotone,
  },
  "sharp": {
    "light": MessageQuestionIconLightSharp,
    "regular": MessageQuestionIconRegularSharp,
    "solid": MessageQuestionIconSolidSharp,
    "thin": MessageQuestionIconThinSharp,
  },
  "sharp-duotone": {
    "light": MessageQuestionIconLightSharpDuotone,
    "regular": MessageQuestionIconRegularSharpDuotone,
    "solid": MessageQuestionIconSolidSharpDuotone,
    "thin": MessageQuestionIconThinSharpDuotone,
  },
};

export const MessageQuestionIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
