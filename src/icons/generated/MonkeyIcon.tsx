import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MonkeyIconLight as MonkeyIconLightClassic, MonkeyIconRegular as MonkeyIconRegularClassic, MonkeyIconSolid as MonkeyIconSolidClassic, MonkeyIconThin as MonkeyIconThinClassic } from "../static/classic/m.js";
import { MonkeyIconDefault as MonkeyIconDefaultDuotone, MonkeyIconLight as MonkeyIconLightDuotone, MonkeyIconRegular as MonkeyIconRegularDuotone, MonkeyIconThin as MonkeyIconThinDuotone } from "../static/duotone/m.js";
import { MonkeyIconLight as MonkeyIconLightSharp, MonkeyIconRegular as MonkeyIconRegularSharp, MonkeyIconSolid as MonkeyIconSolidSharp, MonkeyIconThin as MonkeyIconThinSharp } from "../static/sharp/m.js";
import { MonkeyIconLight as MonkeyIconLightSharpDuotone, MonkeyIconRegular as MonkeyIconRegularSharpDuotone, MonkeyIconSolid as MonkeyIconSolidSharpDuotone, MonkeyIconThin as MonkeyIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MonkeyIconLightClassic,
    "regular": MonkeyIconRegularClassic,
    "solid": MonkeyIconSolidClassic,
    "thin": MonkeyIconThinClassic,
  },
  "duotone": {
    "default": MonkeyIconDefaultDuotone,
    "light": MonkeyIconLightDuotone,
    "regular": MonkeyIconRegularDuotone,
    "thin": MonkeyIconThinDuotone,
  },
  "sharp": {
    "light": MonkeyIconLightSharp,
    "regular": MonkeyIconRegularSharp,
    "solid": MonkeyIconSolidSharp,
    "thin": MonkeyIconThinSharp,
  },
  "sharp-duotone": {
    "light": MonkeyIconLightSharpDuotone,
    "regular": MonkeyIconRegularSharpDuotone,
    "solid": MonkeyIconSolidSharpDuotone,
    "thin": MonkeyIconThinSharpDuotone,
  },
};

export const MonkeyIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
