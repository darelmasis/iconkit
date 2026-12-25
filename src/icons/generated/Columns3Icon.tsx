import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Columns3IconLight as Columns3IconLightClassic, Columns3IconRegular as Columns3IconRegularClassic, Columns3IconSolid as Columns3IconSolidClassic, Columns3IconThin as Columns3IconThinClassic } from "../static/classic/c.js";
import { Columns3IconDefault as Columns3IconDefaultDuotone, Columns3IconLight as Columns3IconLightDuotone, Columns3IconRegular as Columns3IconRegularDuotone, Columns3IconThin as Columns3IconThinDuotone } from "../static/duotone/c.js";
import { Columns3IconLight as Columns3IconLightSharp, Columns3IconRegular as Columns3IconRegularSharp, Columns3IconSolid as Columns3IconSolidSharp, Columns3IconThin as Columns3IconThinSharp } from "../static/sharp/c.js";
import { Columns3IconLight as Columns3IconLightSharpDuotone, Columns3IconRegular as Columns3IconRegularSharpDuotone, Columns3IconSolid as Columns3IconSolidSharpDuotone, Columns3IconThin as Columns3IconThinSharpDuotone } from "../static/sharp-duotone/c.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Columns3IconLightClassic,
    "regular": Columns3IconRegularClassic,
    "solid": Columns3IconSolidClassic,
    "thin": Columns3IconThinClassic,
  },
  "duotone": {
    "default": Columns3IconDefaultDuotone,
    "light": Columns3IconLightDuotone,
    "regular": Columns3IconRegularDuotone,
    "thin": Columns3IconThinDuotone,
  },
  "sharp": {
    "light": Columns3IconLightSharp,
    "regular": Columns3IconRegularSharp,
    "solid": Columns3IconSolidSharp,
    "thin": Columns3IconThinSharp,
  },
  "sharp-duotone": {
    "light": Columns3IconLightSharpDuotone,
    "regular": Columns3IconRegularSharpDuotone,
    "solid": Columns3IconSolidSharpDuotone,
    "thin": Columns3IconThinSharpDuotone,
  },
};

export const Columns3Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
