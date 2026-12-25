import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { JugIconLight as JugIconLightClassic, JugIconRegular as JugIconRegularClassic, JugIconSolid as JugIconSolidClassic, JugIconThin as JugIconThinClassic } from "../static/classic/j.js";
import { JugIconDefault as JugIconDefaultDuotone, JugIconLight as JugIconLightDuotone, JugIconRegular as JugIconRegularDuotone, JugIconThin as JugIconThinDuotone } from "../static/duotone/j.js";
import { JugIconLight as JugIconLightSharp, JugIconRegular as JugIconRegularSharp, JugIconSolid as JugIconSolidSharp, JugIconThin as JugIconThinSharp } from "../static/sharp/j.js";
import { JugIconLight as JugIconLightSharpDuotone, JugIconRegular as JugIconRegularSharpDuotone, JugIconSolid as JugIconSolidSharpDuotone, JugIconThin as JugIconThinSharpDuotone } from "../static/sharp-duotone/j.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": JugIconLightClassic,
    "regular": JugIconRegularClassic,
    "solid": JugIconSolidClassic,
    "thin": JugIconThinClassic,
  },
  "duotone": {
    "default": JugIconDefaultDuotone,
    "light": JugIconLightDuotone,
    "regular": JugIconRegularDuotone,
    "thin": JugIconThinDuotone,
  },
  "sharp": {
    "light": JugIconLightSharp,
    "regular": JugIconRegularSharp,
    "solid": JugIconSolidSharp,
    "thin": JugIconThinSharp,
  },
  "sharp-duotone": {
    "light": JugIconLightSharpDuotone,
    "regular": JugIconRegularSharpDuotone,
    "solid": JugIconSolidSharpDuotone,
    "thin": JugIconThinSharpDuotone,
  },
};

export const JugIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
