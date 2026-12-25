import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BongIconLight as BongIconLightClassic, BongIconRegular as BongIconRegularClassic, BongIconSolid as BongIconSolidClassic, BongIconThin as BongIconThinClassic } from "../static/classic/b.js";
import { BongIconDefault as BongIconDefaultDuotone, BongIconLight as BongIconLightDuotone, BongIconRegular as BongIconRegularDuotone, BongIconThin as BongIconThinDuotone } from "../static/duotone/b.js";
import { BongIconLight as BongIconLightSharp, BongIconRegular as BongIconRegularSharp, BongIconSolid as BongIconSolidSharp, BongIconThin as BongIconThinSharp } from "../static/sharp/b.js";
import { BongIconLight as BongIconLightSharpDuotone, BongIconRegular as BongIconRegularSharpDuotone, BongIconSolid as BongIconSolidSharpDuotone, BongIconThin as BongIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BongIconLightClassic,
    "regular": BongIconRegularClassic,
    "solid": BongIconSolidClassic,
    "thin": BongIconThinClassic,
  },
  "duotone": {
    "default": BongIconDefaultDuotone,
    "light": BongIconLightDuotone,
    "regular": BongIconRegularDuotone,
    "thin": BongIconThinDuotone,
  },
  "sharp": {
    "light": BongIconLightSharp,
    "regular": BongIconRegularSharp,
    "solid": BongIconSolidSharp,
    "thin": BongIconThinSharp,
  },
  "sharp-duotone": {
    "light": BongIconLightSharpDuotone,
    "regular": BongIconRegularSharpDuotone,
    "solid": BongIconSolidSharpDuotone,
    "thin": BongIconThinSharpDuotone,
  },
};

export const BongIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
