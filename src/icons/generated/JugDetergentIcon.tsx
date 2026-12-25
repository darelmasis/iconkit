import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JugDetergentIconLight as JugDetergentIconLightClassic, JugDetergentIconRegular as JugDetergentIconRegularClassic, JugDetergentIconSolid as JugDetergentIconSolidClassic, JugDetergentIconThin as JugDetergentIconThinClassic } from "../static/classic/j.js";
import { JugDetergentIconDefault as JugDetergentIconDefaultDuotone, JugDetergentIconLight as JugDetergentIconLightDuotone, JugDetergentIconRegular as JugDetergentIconRegularDuotone, JugDetergentIconThin as JugDetergentIconThinDuotone } from "../static/duotone/j.js";
import { JugDetergentIconLight as JugDetergentIconLightSharp, JugDetergentIconRegular as JugDetergentIconRegularSharp, JugDetergentIconSolid as JugDetergentIconSolidSharp, JugDetergentIconThin as JugDetergentIconThinSharp } from "../static/sharp/j.js";
import { JugDetergentIconLight as JugDetergentIconLightSharpDuotone, JugDetergentIconRegular as JugDetergentIconRegularSharpDuotone, JugDetergentIconSolid as JugDetergentIconSolidSharpDuotone, JugDetergentIconThin as JugDetergentIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JugDetergentIconLightClassic,
    "regular": JugDetergentIconRegularClassic,
    "solid": JugDetergentIconSolidClassic,
    "thin": JugDetergentIconThinClassic,
  },
  "duotone": {
    "default": JugDetergentIconDefaultDuotone,
    "light": JugDetergentIconLightDuotone,
    "regular": JugDetergentIconRegularDuotone,
    "thin": JugDetergentIconThinDuotone,
  },
  "sharp": {
    "light": JugDetergentIconLightSharp,
    "regular": JugDetergentIconRegularSharp,
    "solid": JugDetergentIconSolidSharp,
    "thin": JugDetergentIconThinSharp,
  },
  "sharp-duotone": {
    "light": JugDetergentIconLightSharpDuotone,
    "regular": JugDetergentIconRegularSharpDuotone,
    "solid": JugDetergentIconSolidSharpDuotone,
    "thin": JugDetergentIconThinSharpDuotone,
  },
};

export const JugDetergentIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
