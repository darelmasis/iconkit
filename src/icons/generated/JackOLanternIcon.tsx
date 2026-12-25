import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JackOLanternIconLight as JackOLanternIconLightClassic, JackOLanternIconRegular as JackOLanternIconRegularClassic, JackOLanternIconSolid as JackOLanternIconSolidClassic, JackOLanternIconThin as JackOLanternIconThinClassic } from "../static/classic/j.js";
import { JackOLanternIconDefault as JackOLanternIconDefaultDuotone, JackOLanternIconLight as JackOLanternIconLightDuotone, JackOLanternIconRegular as JackOLanternIconRegularDuotone, JackOLanternIconThin as JackOLanternIconThinDuotone } from "../static/duotone/j.js";
import { JackOLanternIconLight as JackOLanternIconLightSharp, JackOLanternIconRegular as JackOLanternIconRegularSharp, JackOLanternIconSolid as JackOLanternIconSolidSharp, JackOLanternIconThin as JackOLanternIconThinSharp } from "../static/sharp/j.js";
import { JackOLanternIconLight as JackOLanternIconLightSharpDuotone, JackOLanternIconRegular as JackOLanternIconRegularSharpDuotone, JackOLanternIconSolid as JackOLanternIconSolidSharpDuotone, JackOLanternIconThin as JackOLanternIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JackOLanternIconLightClassic,
    "regular": JackOLanternIconRegularClassic,
    "solid": JackOLanternIconSolidClassic,
    "thin": JackOLanternIconThinClassic,
  },
  "duotone": {
    "default": JackOLanternIconDefaultDuotone,
    "light": JackOLanternIconLightDuotone,
    "regular": JackOLanternIconRegularDuotone,
    "thin": JackOLanternIconThinDuotone,
  },
  "sharp": {
    "light": JackOLanternIconLightSharp,
    "regular": JackOLanternIconRegularSharp,
    "solid": JackOLanternIconSolidSharp,
    "thin": JackOLanternIconThinSharp,
  },
  "sharp-duotone": {
    "light": JackOLanternIconLightSharpDuotone,
    "regular": JackOLanternIconRegularSharpDuotone,
    "solid": JackOLanternIconSolidSharpDuotone,
    "thin": JackOLanternIconThinSharpDuotone,
  },
};

export const JackOLanternIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
