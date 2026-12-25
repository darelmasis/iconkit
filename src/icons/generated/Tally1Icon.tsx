import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { Tally1IconLight as Tally1IconLightClassic, Tally1IconRegular as Tally1IconRegularClassic, Tally1IconSolid as Tally1IconSolidClassic, Tally1IconThin as Tally1IconThinClassic } from "../static/classic/t.js";
import { Tally1IconDefault as Tally1IconDefaultDuotone, Tally1IconLight as Tally1IconLightDuotone, Tally1IconRegular as Tally1IconRegularDuotone, Tally1IconThin as Tally1IconThinDuotone } from "../static/duotone/t.js";
import { Tally1IconLight as Tally1IconLightSharp, Tally1IconRegular as Tally1IconRegularSharp, Tally1IconSolid as Tally1IconSolidSharp, Tally1IconThin as Tally1IconThinSharp } from "../static/sharp/t.js";
import { Tally1IconLight as Tally1IconLightSharpDuotone, Tally1IconRegular as Tally1IconRegularSharpDuotone, Tally1IconSolid as Tally1IconSolidSharpDuotone, Tally1IconThin as Tally1IconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": Tally1IconLightClassic,
    "regular": Tally1IconRegularClassic,
    "solid": Tally1IconSolidClassic,
    "thin": Tally1IconThinClassic,
  },
  "duotone": {
    "default": Tally1IconDefaultDuotone,
    "light": Tally1IconLightDuotone,
    "regular": Tally1IconRegularDuotone,
    "thin": Tally1IconThinDuotone,
  },
  "sharp": {
    "light": Tally1IconLightSharp,
    "regular": Tally1IconRegularSharp,
    "solid": Tally1IconSolidSharp,
    "thin": Tally1IconThinSharp,
  },
  "sharp-duotone": {
    "light": Tally1IconLightSharpDuotone,
    "regular": Tally1IconRegularSharpDuotone,
    "solid": Tally1IconSolidSharpDuotone,
    "thin": Tally1IconThinSharpDuotone,
  },
};

export const Tally1Icon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
