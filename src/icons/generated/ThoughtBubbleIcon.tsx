import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { ThoughtBubbleIconLight as ThoughtBubbleIconLightClassic, ThoughtBubbleIconRegular as ThoughtBubbleIconRegularClassic, ThoughtBubbleIconSolid as ThoughtBubbleIconSolidClassic, ThoughtBubbleIconThin as ThoughtBubbleIconThinClassic } from "../static/classic/t.js";
import { ThoughtBubbleIconDefault as ThoughtBubbleIconDefaultDuotone, ThoughtBubbleIconLight as ThoughtBubbleIconLightDuotone, ThoughtBubbleIconRegular as ThoughtBubbleIconRegularDuotone, ThoughtBubbleIconThin as ThoughtBubbleIconThinDuotone } from "../static/duotone/t.js";
import { ThoughtBubbleIconLight as ThoughtBubbleIconLightSharp, ThoughtBubbleIconRegular as ThoughtBubbleIconRegularSharp, ThoughtBubbleIconSolid as ThoughtBubbleIconSolidSharp, ThoughtBubbleIconThin as ThoughtBubbleIconThinSharp } from "../static/sharp/t.js";
import { ThoughtBubbleIconLight as ThoughtBubbleIconLightSharpDuotone, ThoughtBubbleIconRegular as ThoughtBubbleIconRegularSharpDuotone, ThoughtBubbleIconSolid as ThoughtBubbleIconSolidSharpDuotone, ThoughtBubbleIconThin as ThoughtBubbleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": ThoughtBubbleIconLightClassic,
    "regular": ThoughtBubbleIconRegularClassic,
    "solid": ThoughtBubbleIconSolidClassic,
    "thin": ThoughtBubbleIconThinClassic,
  },
  "duotone": {
    "default": ThoughtBubbleIconDefaultDuotone,
    "light": ThoughtBubbleIconLightDuotone,
    "regular": ThoughtBubbleIconRegularDuotone,
    "thin": ThoughtBubbleIconThinDuotone,
  },
  "sharp": {
    "light": ThoughtBubbleIconLightSharp,
    "regular": ThoughtBubbleIconRegularSharp,
    "solid": ThoughtBubbleIconSolidSharp,
    "thin": ThoughtBubbleIconThinSharp,
  },
  "sharp-duotone": {
    "light": ThoughtBubbleIconLightSharpDuotone,
    "regular": ThoughtBubbleIconRegularSharpDuotone,
    "solid": ThoughtBubbleIconSolidSharpDuotone,
    "thin": ThoughtBubbleIconThinSharpDuotone,
  },
};

export const ThoughtBubbleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
