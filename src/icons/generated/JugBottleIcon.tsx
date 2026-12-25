import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JugBottleIconLight as JugBottleIconLightClassic, JugBottleIconRegular as JugBottleIconRegularClassic, JugBottleIconSolid as JugBottleIconSolidClassic, JugBottleIconThin as JugBottleIconThinClassic } from "../static/classic/j.js";
import { JugBottleIconDefault as JugBottleIconDefaultDuotone, JugBottleIconLight as JugBottleIconLightDuotone, JugBottleIconRegular as JugBottleIconRegularDuotone, JugBottleIconThin as JugBottleIconThinDuotone } from "../static/duotone/j.js";
import { JugBottleIconLight as JugBottleIconLightSharp, JugBottleIconRegular as JugBottleIconRegularSharp, JugBottleIconSolid as JugBottleIconSolidSharp, JugBottleIconThin as JugBottleIconThinSharp } from "../static/sharp/j.js";
import { JugBottleIconLight as JugBottleIconLightSharpDuotone, JugBottleIconRegular as JugBottleIconRegularSharpDuotone, JugBottleIconSolid as JugBottleIconSolidSharpDuotone, JugBottleIconThin as JugBottleIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JugBottleIconLightClassic,
    "regular": JugBottleIconRegularClassic,
    "solid": JugBottleIconSolidClassic,
    "thin": JugBottleIconThinClassic,
  },
  "duotone": {
    "default": JugBottleIconDefaultDuotone,
    "light": JugBottleIconLightDuotone,
    "regular": JugBottleIconRegularDuotone,
    "thin": JugBottleIconThinDuotone,
  },
  "sharp": {
    "light": JugBottleIconLightSharp,
    "regular": JugBottleIconRegularSharp,
    "solid": JugBottleIconSolidSharp,
    "thin": JugBottleIconThinSharp,
  },
  "sharp-duotone": {
    "light": JugBottleIconLightSharpDuotone,
    "regular": JugBottleIconRegularSharpDuotone,
    "solid": JugBottleIconSolidSharpDuotone,
    "thin": JugBottleIconThinSharpDuotone,
  },
};

export const JugBottleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
