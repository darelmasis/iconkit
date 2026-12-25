import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { AssistiveListeningSystemsIconLight as AssistiveListeningSystemsIconLightClassic, AssistiveListeningSystemsIconRegular as AssistiveListeningSystemsIconRegularClassic, AssistiveListeningSystemsIconSolid as AssistiveListeningSystemsIconSolidClassic, AssistiveListeningSystemsIconThin as AssistiveListeningSystemsIconThinClassic } from "../static/classic/a.js";
import { AssistiveListeningSystemsIconDefault as AssistiveListeningSystemsIconDefaultDuotone, AssistiveListeningSystemsIconLight as AssistiveListeningSystemsIconLightDuotone, AssistiveListeningSystemsIconRegular as AssistiveListeningSystemsIconRegularDuotone, AssistiveListeningSystemsIconThin as AssistiveListeningSystemsIconThinDuotone } from "../static/duotone/a.js";
import { AssistiveListeningSystemsIconLight as AssistiveListeningSystemsIconLightSharp, AssistiveListeningSystemsIconRegular as AssistiveListeningSystemsIconRegularSharp, AssistiveListeningSystemsIconSolid as AssistiveListeningSystemsIconSolidSharp, AssistiveListeningSystemsIconThin as AssistiveListeningSystemsIconThinSharp } from "../static/sharp/a.js";
import { AssistiveListeningSystemsIconLight as AssistiveListeningSystemsIconLightSharpDuotone, AssistiveListeningSystemsIconRegular as AssistiveListeningSystemsIconRegularSharpDuotone, AssistiveListeningSystemsIconSolid as AssistiveListeningSystemsIconSolidSharpDuotone, AssistiveListeningSystemsIconThin as AssistiveListeningSystemsIconThinSharpDuotone } from "../static/sharp-duotone/a.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": AssistiveListeningSystemsIconLightClassic,
    "regular": AssistiveListeningSystemsIconRegularClassic,
    "solid": AssistiveListeningSystemsIconSolidClassic,
    "thin": AssistiveListeningSystemsIconThinClassic,
  },
  "duotone": {
    "default": AssistiveListeningSystemsIconDefaultDuotone,
    "light": AssistiveListeningSystemsIconLightDuotone,
    "regular": AssistiveListeningSystemsIconRegularDuotone,
    "thin": AssistiveListeningSystemsIconThinDuotone,
  },
  "sharp": {
    "light": AssistiveListeningSystemsIconLightSharp,
    "regular": AssistiveListeningSystemsIconRegularSharp,
    "solid": AssistiveListeningSystemsIconSolidSharp,
    "thin": AssistiveListeningSystemsIconThinSharp,
  },
  "sharp-duotone": {
    "light": AssistiveListeningSystemsIconLightSharpDuotone,
    "regular": AssistiveListeningSystemsIconRegularSharpDuotone,
    "solid": AssistiveListeningSystemsIconSolidSharpDuotone,
    "thin": AssistiveListeningSystemsIconThinSharpDuotone,
  },
};

export const AssistiveListeningSystemsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
